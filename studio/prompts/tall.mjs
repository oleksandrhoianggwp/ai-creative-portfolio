// Vertical re-shoots: the 4:5 frame is the reference, the set is re-framed for 9:16 with room for copy.
import fs from 'node:fs'; import path from 'node:path';
const f = path.join(import.meta.dirname, 'shots.json'); const s = JSON.parse(fs.readFileSync(f, 'utf8')).filter(x => !x.id.endsWith('-tall'));
const T = {
  'truce-1': 'The bottle clutter and the yellow jar sit in the band between 42 and 72 percent of the height. Above them only empty pink tile wall, below them empty glossy pink tiled counter.',
  'truce-4': 'Same woman, same balm stripe and expression. Her face sits between 36 and 72 percent of the height on the right, pink tile wall fills the whole top third and the left edge.',
  'tenpast-pack': 'The three tins stand between 50 and 70 percent of the height, the three painted colour bands run straight up above them, empty, and the coloured floor continues below.',
  'tenpast-2': 'The bedside table with the plum tin and cup sits between 48 and 74 percent of the height, dark empty wall above, dark floor and table legs below.',
  'tenpast-4': 'The baker, window and tangerine tin sit between 34 and 74 percent of the height, plain shadowed tiled wall above, dark worktop front below.',
  'mizzle-1': 'Same young man, same red shell, standing square to camera, whole figure between 30 and 78 percent of the height, wet concrete ceiling and wall above, wide rain-covered ground below.',
  'kiln-1': 'The building with its green entrance, chimney and the single lit kitchen window sits between 40 and 75 percent of the height, clear deep-blue evening sky above, wet cobbles below.',
  'kiln-4': 'The sandwich, brochure, coffee and keys are grouped between 44 and 76 percent of the height, empty dark-green tile above and below.',
  'redtip-2': 'The desk with pizza box and paper stacks sits between 45 and 76 percent of the height, dark city window above, dark desk front below.',
  'hale-1': 'Same silver-haired woman, same pink tank top and barbell, framed from mid-thigh up: top of her hair at 36 percent of the height, barbell at 80 percent. Pure cobalt seamless above her.',
  'hale-2': 'The hands and gherkin jar sit between 42 and 76 percent of the height, empty lemon yellow above and below.',
  'hale-4': 'The same four friends sit between 38 and 74 percent of the height, empty cobalt-blue wall above, rubber gym floor below.',
};
for (const [id, c] of Object.entries(T)) { const b = s.find(x => x.id === id); s.push({ id: id + '-tall', brand: b.brand, aspect: '9:16', reference: id, prompt: `Re-shoot the attached photograph for a tall vertical 9:16 frame. Keep the same subject, objects, materials, colours, light direction and lens character. ${c} Real commercial photograph with correct anatomy and believable physics, not an illustration, not a stretched or mirrored copy. Absolutely no text, letters, numbers, logos or labels anywhere; packs and paper stay blank. Aspect ratio 9:16.` }); }
fs.writeFileSync(f, JSON.stringify(s, null, 1)); console.log(s.length);
