import fs from 'node:fs/promises';
import path from 'node:path';

const data = JSON.parse(await fs.readFile('data/decks.json', 'utf8'));
const deck = data.decks.find(d => d.id === 'arc-v-pendulum');
const knowledge = JSON.parse(await fs.readFile('data/knowledge-base.json', 'utf8'));
const requiredNames = new Set([...deck.decklist.main, ...deck.decklist.extra].map(x => x[0]));
const rulingNames = knowledge.ruling.cases.flatMap(x => x.cards || []);
const names = [...new Set([...requiredNames, ...knowledge.metaStaples.entries.map(x => x.name), ...rulingNames])];
const outDir = 'assets/cards';
await fs.mkdir(outDir, { recursive: true });
const mapping = {};
const details = {};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

for (const name of names) {
  const endpoint = 'https://db.ygoprodeck.com/api/v7/cardinfo.php?name=' + encodeURIComponent(name);
  let card;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(endpoint, { headers: { 'User-Agent': 'Mastery-YGO-Advanced-Format/1.0' } });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const payload = await response.json();
      card = payload.data?.[0];
      if (!card?.card_images?.[0]?.image_url_small) throw new Error('Immagine non trovata');
      break;
    } catch (error) {
      if (attempt === 3) {
        if (requiredNames.has(name)) throw new Error('Impossibile recuperare ' + name + ': ' + error.message);
        console.warn('Miniatura opzionale non disponibile:', name, error.message);
        card = null;
        break;
      }
      await sleep(1000 * attempt);
    }
  }
  if (!card) continue;
  details[name] = { id: card.id, name: card.name, type: card.type, desc: card.desc, race: card.race, attribute: card.attribute, level: card.level, atk: card.atk, def: card.def, scale: card.scale, linkval: card.linkval };
  try {
    const imageUrl = name === 'Odd-Eyes Rebellion Dragon Overlord' ? card.card_images[0].image_url : card.card_images[0].image_url_small;
    const image = await fetch(imageUrl);
    if (!image.ok) throw new Error('HTTP ' + image.status);
    const buffer = Buffer.from(await image.arrayBuffer());
    const filename = card.id + '.jpg';
    await fs.writeFile(path.join(outDir, filename), buffer);
    mapping[name] = 'assets/cards/' + filename;
  } catch (error) {
    if (requiredNames.has(name)) throw new Error('Download immagine fallito: ' + name + ': ' + error.message);
    console.warn('Miniatura opzionale non scaricata:', name, error.message);
  }
  console.log('Scaricata miniatura:', name);
  await sleep(120);
}
await fs.writeFile('data/card-images.json', JSON.stringify(mapping, null, 2) + '\n');
await fs.writeFile('data/card-details.json', JSON.stringify(details, null, 2) + '\n');
console.log('Miniature e testi carta pronti:', Object.keys(mapping).length, Object.keys(details).length);
