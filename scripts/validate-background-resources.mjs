import assert from 'node:assert/strict'
import fs from 'node:fs'
// These standalone backgrounds share authored source between copy-install and npm.
// A shim importing its own installation target passes ordinary registry shape checks,
// but breaks consumers. Verify payloads and package input bytes, not just file presence.
const backgrounds = [
  'aura-blob',
  'aurora-beam',
  'aurora-blur',
  'axial-beam',
  'chroma-waves',
  'dappled-light',
  'eclipse',
  'flame-paths',
  'glass-flow',
  'glass-keys',
  'glass-tiles',
  'gradient-bars',
  'horizon-bloom',
  'interactive-grid',
  'light-droplets',
  'liquid-bars',
  'metallic-swirl',
  'momentum-swirl',
  'neon-reveal',
  'radar-sweep',
  'rubber-fluid',
  'spectral-clouds',
  'spectral-tiles',
  'stipple-gradient',
  'terminal-rain',
  'neural-web',
  'pixel-matrix',
  'warp-tunnel',
  'starfield-cosmos',
  'glyph-field',
  'glass-coins',
  'cosmic-orb',
]
for (const id of backgrounds) {
  const source = fs.readFileSync(`components/spectrumui/${id}.tsx`, 'utf8')
  const resource = JSON.parse(fs.readFileSync(`public/r/${id}.json`, 'utf8'))
  assert.equal(resource.files[0].content, source, `${id}: registry must contain executable source`)
  assert.equal(fs.readFileSync(`packages/velocity-ui-labs/original/${id}.tsx`, 'utf8'), source, `${id}: npm source diverged`)
  assert(!resource.registryDependencies?.includes(`@spectrumui/${id}`), `${id}: circular install dependency`)
  assert(!source.includes(`from "@/components/spectrumui/${id}"`), `${id}: self import`)
}
console.log(`Verified standalone install payloads and authored npm source for ${backgrounds.length} backgrounds`)
