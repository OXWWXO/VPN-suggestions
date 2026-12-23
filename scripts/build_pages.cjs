// Keep each character's three renditions on the same cache key across deployments.
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const tools = path.join(__dirname, '../tools');
const output = path.resolve(process.argv[2] || 'public');
const html = fs.readFileSync(path.join(tools, 'compare.html'), 'utf8');
const marker = 'const artVersions={};';
if (!html.includes(marker)) throw new Error('Missing art version placeholder in compare.html');

const versions = {};
const crew = JSON.parse(html.split('<script type="application/json" id="characters">')[1].split('</script>')[0]);
for (const {id} of crew) {
  const hash = createHash('sha256');
  for (const folder of ['', 'thumb', 'icon']) {
    hash.update(fs.readFileSync(path.join(tools, 'art', folder, id + '.webp')));
  }
  versions[id] = hash.digest('hex').slice(0, 16);
}

fs.mkdirSync(output, {recursive: true});
fs.cpSync(path.join(tools, 'art'), path.join(output, 'art'), {recursive: true});
const page = html.replace(marker, 'const artVersions=' + JSON.stringify(versions) + ';');
fs.writeFileSync(path.join(output, 'index.html'), page);
