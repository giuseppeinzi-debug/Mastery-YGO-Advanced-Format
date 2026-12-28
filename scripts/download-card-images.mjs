import fs from 'node:fs/promises';
import path from 'node:path';

const data = JSON.parse(await fs.readFile('data/decks.json', 'utf8'));
const knowledge = JSON.parse(await fs.readFile('data/knowledge-base.json', 'utf8'));
const existing = JSON.parse(await fs.readFile('data/card-images.json', 'utf8').catch(() => '{}'));

// Include every deck/version, not only ARC-V. Also collect cards explicitly
// referenced by chapter cards and interaction maps.
const names = new Set();
for (const deck of data.decks || []) {
  for (const version of deck.versions || []) {
    const list = version.decklist || version.list;
    for (const group of ['main', 'extra', 'side']) {
      for (const entry of list?.[group] || []) if (entry?.[0]) names.add(entry[0]);
    }
  }
  const list = deck.decklist;
  for (const group of ['main', 'extra', 'side']) {
    for (const entry of list?.[group] || []) if (entry?.[0]) names.add(entry[0]);
  }
  for (const chapter of deck.chapters || []) {
    const html = chapter.content || '';
    for (const match of html.matchAll(/class=["'][^"']*card-entry[^"']*["'][^>]*>[\\s\\S]*?<h[34][^>]*>([^<]+)<\\/h[34]/gi)) {
      const name = match[1].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/\\s*[×xX]\\s*\\d+\\s*$/, '').trim();
      if (name) names.add(name);
    }
    for (const match of html.matchAll(/data-card=["']([^"']+)["']/g)) if (match[1]) names.add(match[1]);
  }
}
for (const entry of knowledge.metaStaples?.entries || []) if (entry.name) names.add(entry.name);
for (const item of knowledge.ruling?.cases || []) for (const name of item.cards || []) names.add(name);

const outDir = 'assets/cards';
await fs.mkdir(outDir, { recursive: true });
const mapping = { ...existing };
const details = {};
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const canonical = name => String(name || '').replace(/\\s*[×xX]\\s*\\d+\\s*$/, '').trim();

for (const rawName of [...names]) {
  const name = canonical(rawName);
  if (!name) continue;
  const cachedUrl = mapping[name];
  // Reuse already-downloaded local files only when they exist in this build.
  if (cachedUrl?.startsWith('assets/cards/')) {
    try { await fs.access(cachedUrl); continue; } catch {}
  }
  let card = null;
  const endpoints = [
    'https://db.ygoprodeck.com/api/v7/cardinfo.php?name=' + encodeURIComponent(name),
    'https://db.ygoprodeck.com/api/v7/cardinfo.php?fname=' + encodeURIComponent(name)
  ];
  for (const endpoint of endpoints) {
    for (let attempt = 1; attempt <= 3 && !card; attempt++) {
      try {
        const response = await fetch(endpoint, { headers: { 'User-Agent': 'Mastery-YGO-Advanced-Format/1.0' } });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        const payload = await response.json();
        card = payload.data?.find(x => x.name?.toLowerCase() === name.toLowerCase()) || null;
        if (!card) throw new Error('Nome carta non trovato');
      } catch (error) {
        if (attempt === 3) console.warn('Lookup non riuscito:', name, error.message);
        else await sleep(500 * attempt);
      }
    }
    if (card) break;
  }
  if (!card) {
    // Preserve a previously known remote URL as a fallback; never erase it.
    if (!mapping[name]) console.warn('Carta senza immagine:', name);
    continue;
  }
  details[name] = { id: card.id, name: card.name, type: card.type, desc: card.desc, race: card.race, attribute: card.attribute, level: card.level, atk: card.atk, def: card.def, scale: card.scale, linkval: card.linkval };
  const image = card.card_images?.[0];
  const imageUrl = name === 'Odd-Eyes Rebellion Dragon Overlord' ? image?.image_url : image?.image_url_small || image?.image_url;
  if (imageUrl) {
    try {
      const response = await fetch(imageUrl);
      if (!response.ok) throw new Error('HTTP ' + response.status);
      const filename = card.id + '.jpg';
      await fs.writeFile(path.join(outDir, filename), Buffer.from(await response.arrayBuffer()));
      mapping[name] = 'assets/cards/' + filename;
      console.log('Miniatura locale:', name);
    } catch (error) {
      console.warn('Download miniatura non riuscito:', name, error.message);
      if (!mapping[name]) mapping[name] = imageUrl;
    }
  }
  await sleep(100);
}
await fs.writeFile('data/card-images.json', JSON.stringify(mapping, null, 2) + '\\n');
await fs.writeFile('data/card-details.json', JSON.stringify(details, null, 2) + '\\n');
console.log('Miniature pronte:', Object.keys(mapping).length, 'immagini;', Object.keys(details).length, 'schede carta; deck analizzati:', (data.decks || []).length);
