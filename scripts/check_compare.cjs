'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../tools/compare.html'), 'utf8');
const catalog = JSON.parse(html.match(/<script id="catalog" type="application\/json">([\s\S]*?)<\/script>/)[1]);
// Run the calculator as shipped in the page, without loading any artwork or network resources.
const inline = html.match(/<script>\s*'use strict';([\s\S]*?)const presets = /)[1];
function calculator(data) {
  const context = {
    document: {getElementById(id) {
      if (id === 'catalog') return {textContent: JSON.stringify(data)};
      if (id === 'provider') return {add() {}};
      throw new Error('Unexpected DOM lookup: ' + id);
    }},
    Option: function Option() {}
  };
  const compare = vm.runInNewContext("'use strict';\n" + inline + '\ncompare;', context);
  return overrides => compare({usage: 50, rate: 1, months: 3, limit: 50,
    kind: 'all', provider: 'all', sort: 'total', ...overrides});
}

const compare = calculator({
  renewing: {name: 'Recurring', plans: [['Recurring', 100, [20, 49]]]},
  yearly: {name: 'Annual pool', plans: [['Annual pool', 100, [null, null, null, 40], 'annual']]},
  pack: {name: 'Non-expiring pool', unit:'GiB', plans: [['Pool', 128, [30], 'pack']]}
});
const values = (result, f) => Array.from(result.matches, f);

test('monthly capacity renews; annual and unlimited plans share a single pool', () => {
  assert.deepEqual(values(compare({usage: 50}), p => p.id), ['renewing', 'renewing']);
  assert.deepEqual(values(compare({usage: 30}), p => p.id), ['pack', 'yearly', 'renewing', 'renewing']);
});

test('GiB boundary floors the suggested GB to a feasible value', () => {
  assert.equal(compare({provider:'pack', usage:45.81}).matches.length, 1);
  const rejected = compare({provider:'pack', usage:45.82});
  assert.equal(rejected.matches.length, 0);
  assert.match(rejected.hint, /45\.81 GB/);
  assert.equal(compare({provider:'pack', usage:22.90, rate:2}).matches.length, 1);
  assert.match(compare({provider:'pack', usage:22.91, rate:2}).hint, /22\.9 GB/);
});

test('budget limits each installment; exact-cent boundary is accepted', () => {
  const opts = {provider:'renewing', usage:100, months:4};
  const allowed = compare({...opts, limit:20});
  assert.deepEqual(values(allowed, p => [p.count, p.total]), [[4, 8000]]);
  assert.equal(allowed.hint, '');
  assert.match(compare({...opts, limit:19.99}).hint, /¥20/);
  assert.match(compare({...opts, usage:100.01, limit:19.99}).hint, /最多可用 100 GB/);
});

test('filter mismatch is distinguished from budget and capacity', () => {
  assert.match(compare({provider:'pack', kind:'monthly'}).hint, /没有这种套餐/);
  assert.match(compare({provider:'yearly', kind:'pool', usage:34, limit:0}).hint, /33\.33 GB/);
});

test('the published FlyBit example retains the same prices and ranking', () => {
  const real = calculator(catalog);
  const opts = {provider:'flybit', limit:50, months:3};
  assert.equal(real({...opts, usage:30}).matches[0].total, 3600);
  assert.equal(real({...opts, usage:50}).matches[0].total, 4200);
});
