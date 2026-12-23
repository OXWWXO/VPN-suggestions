// Prepare static derivatives when artwork changes. Pages serves the checked-in files.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const tools = path.join(__dirname, '../tools');
const art = path.join(tools, 'art');
const html = fs.readFileSync(path.join(tools, 'compare.html'), 'utf8');
const crew = JSON.parse(html.split('<script type="application/json" id="characters">')[1].split('</script>')[0]);

async function build() {
  for (const dir of ['thumb', 'icon']) fs.mkdirSync(path.join(art, dir), {recursive: true});
  for (const {id, focus, pan} of crew) {
    const file = id + '.webp';
    const image = sharp(path.join(art, file));
    const {width, height} = await image.metadata();
    const wide = width > height;
    if (wide !== (pan != null)) throw new Error('Check landscape pan for ' + id);
    // Keep the entire composition in the preview. Only the small avatar is cropped.
    await image.clone().resize(wide ? 640 : 320).webp({quality: 76, effort: 5})
      .toFile(path.join(art, 'thumb', file));
    const side = Math.round(wide ? height * .65 : width / 2.7);
    const offset = (size, percent) => Math.max(0, Math.min(size - side, Math.round(size * percent / 100 - side / 2)));
    const left = offset(width, focus[0]), top = offset(height, focus[1]);
    await image.extract({left, top, width: side, height: side}).resize(112)
      .webp({quality: 80, effort: 5}).toFile(path.join(art, 'icon', file));
  }
  await sharp(path.join(tools, '../assets/sky/backup.webp')).resize({width: 960, withoutEnlargement: true})
    .webp({quality: 66}).toFile(path.join(art, 'sky.webp'));
}
build().catch(error => { console.error(error); process.exitCode = 1; });
