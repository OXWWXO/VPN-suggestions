// Exercise the same inline pricing code used by both Pages and offline copies.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const page = fs.readFileSync(path.join(__dirname, '../tools/compare.html'), 'utf8');
const logic = page.match(/<script id="pricing">([\s\S]*?)<\/script>/)[1];
// Fixed fixtures keep these checks independent of historical price updates.
const catalog = {
  basic: {plans: [['monthly', 100, [8.8]], ['quarterly', 100, [null, 24]]]},
  shared: {unit: 'GiB', plans: [['pool', 128, [36], 'pack']]},
  home: {plans: [['static', 250, [20], 'static']]}
};
const {compare, presets, keys} = vm.runInNewContext(logic + '\n({compare, presets, keys})', {catalog});
const quotes = options => compare({
  usage: 80, rate: 1, months: 3, limit: 50, kind: 'all', provider: 'basic',
  sort: 'total', ...options
});
const totals = options => Array.from(quotes(options), q => q.total);
assert.deepEqual(totals({}), [2400, 2640]);
assert.deepEqual(totals({limit: 8.79}), []);
assert.deepEqual(totals({limit: 8.80, totalLimit: 26.40}), [2640]);
assert.deepEqual(totals({limit: 8.80, totalLimit: 26.39}), []);
assert.deepEqual(totals({totalLimit: 0}), []);
assert.deepEqual(totals({months: 4}), [3520, 4800]);
assert.deepEqual(totals({months: 4, totalLimit: 47.99}), [3520]);
assert.deepEqual(totals({sort: 'amount'}), [2640, 2400]);
assert.deepEqual(totals({provider: 'shared', usage: 45}), [3600]);
assert.deepEqual(totals({provider: 'shared', usage: 46}), []);
assert.deepEqual(totals({rate: 2}), []);
const scenarios = Array.from(presets, values => Object.fromEntries(keys.map((k,i) => [k,values[i]])));
assert.deepEqual(scenarios.map(s => s.provider), ['all','all','all','all']);
assert.deepEqual(scenarios.map(s => s.kind), ['all','static','all','all']);
assert.equal(quotes(scenarios[1])[0].id, 'home');
console.log('Quote checks passed: budget limits, payment cycles, pooled usage, presets.');
