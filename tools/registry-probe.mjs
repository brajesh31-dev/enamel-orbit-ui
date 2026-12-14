import assert from 'node:assert/strict';
const [name,slug]=process.argv.slice(2);
const registered=new Map();
globalThis.HTMLElement=class {};
globalThis.customElements={get:k=>registered.get(k),define:(k,v)=>registered.set(k,v)};
await import(name);
const all=['wire-loop','enamel-pour','bloom-glint','furnace-aperture','sector-gauge','glass-clarity','die-set','cool-halo'];
assert.deepEqual([...registered.keys()].sort(),(slug?[slug.slice(1)]:all).map(k=>'enamel-orbit-'+k).sort());
