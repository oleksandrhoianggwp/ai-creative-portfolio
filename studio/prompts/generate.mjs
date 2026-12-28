// Image production queue: one Codex session per shot, built-in image generation only (ChatGPT plan, no API key).
// node studio/prompts/generate.mjs [--workers=3] [--shots=file.json] id id ...   Waits for a shot's reference image before starting it.
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os'; import { spawn } from 'node:child_process';
const root = path.resolve(import.meta.dirname, '../..'), raw = path.join(root, 'studio/images/raw'), tmp = path.join(os.tmpdir(), 'ad-studio-shots');
fs.mkdirSync(raw, { recursive: true }); fs.mkdirSync(tmp, { recursive: true });
const binDir = path.join(process.env.LOCALAPPDATA, 'OpenAI/Codex/bin');
const codex = process.env.CODEX || fs.readdirSync(binDir).map(d => path.join(binDir, d, 'codex.exe')).find(f => fs.existsSync(f));
const args = process.argv.slice(2);
const shots = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, args.find(a => a.startsWith('--shots='))?.split('=')[1] ?? 'shots.json'), 'utf8'));
const workers = +(args.find(a => a.startsWith('--workers='))?.split('=')[1] ?? 3);
const queue = args.filter(a => !a.startsWith('--')).map(id => shots.find(s => s.id === id) ?? (() => { throw new Error('unknown ' + id) })());
const exists = id => fs.existsSync(path.join(raw, id + '.png'));
function shoot(s, attempt = 1) {
  return new Promise(res => {
    const t = Date.now(), work = path.join(tmp, 'w-' + s.id); fs.mkdirSync(work, { recursive: true });
    const a = ['exec', '--skip-git-repo-check', '-s', 'read-only', '-c', 'model_reasoning_effort="low"', '-C', work];
    if (s.reference) a.push('-i', path.join(raw, s.reference + '.png'));
    a.push('--', `Call your built-in image generation tool exactly once${s.reference ? ', passing the attached image as the reference so the product or garment keeps the same shape, material and proportions' : ''}, with the prompt between the markers verbatim. Do not run shell commands, read skills, save files or use any API key. Then reply DONE.\n<<<\n${s.prompt}\n>>>`);
    const p = spawn(codex, a, { stdio: ['ignore', 'pipe', 'pipe'] }); let log = '';
    p.stdout.on('data', d => log += d); p.stderr.on('data', d => log += d);
    const kill = setTimeout(() => p.kill(), 420000);
    p.on('close', async () => {
      clearTimeout(kill); fs.writeFileSync(path.join(tmp, s.id + '.log'), log);
      const sid = log.match(/session id:\s*([0-9a-f-]{36})/)?.[1], dir = sid && path.join(os.homedir(), '.codex/generated_images', sid);
      const f = dir && fs.existsSync(dir) && fs.readdirSync(dir).filter(x => x.endsWith('.png')).map(x => path.join(dir, x)).sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
      const sec = Math.round((Date.now() - t) / 1000);
      if (f) { fs.copyFileSync(f, path.join(raw, s.id + '.png')); console.log(`OK   ${s.id} ${sec}s`); return res(); }
      console.log(`MISS ${s.id} ${sec}s attempt ${attempt}: ${log.trim().split('\n').slice(-2).join(' ').slice(0, 200)}`);
      if (attempt < 2) await shoot(s, 2); res();
    });
  });
}
await Promise.all(Array.from({ length: workers }, async () => {
  while (queue.length) {
    const i = queue.findIndex(s => !s.reference || (exists(s.reference) && !queue.some(q => q !== s && q.id === s.reference)));
    if (i < 0) { await new Promise(r => setTimeout(r, 4000)); continue; }
    await shoot(queue.splice(i, 1)[0]);
  }
}));
