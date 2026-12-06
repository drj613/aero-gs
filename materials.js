// Each influence is the change in the displayed unit over a full source-slider sweep.
const materialControls = [
  {id:'opacity', label:'Frame opacity', group:'Surface', unit:'%', min:20, max:100, neutral:75, influence:[24,-35,-29]},
  {id:'content', label:'Content backing', group:'Surface', unit:'%', min:65, max:100, neutral:90, influence:[36,44,14]},
  {id:'blur', label:'Backdrop blur', group:'Surface', unit:'px', min:0, max:36, neutral:8, influence:[-6,17,15]},
  {id:'tint', label:'Accent tint', group:'Surface', unit:'%', min:0, max:100, neutral:22, influence:[51,22,-16]},

  {id:'gloss', label:'Crown highlight', group:'Lighting', unit:'%', min:0, max:100, neutral:18, influence:[51,21,14]},
  {id:'rim', label:'Rim light', group:'Lighting', unit:'%', min:0, max:100, neutral:18, influence:[9,38,44]},
  {id:'bevel', label:'Button bevel', group:'Lighting', unit:'px', min:0, max:5, neutral:1, influence:[3,1,-1]},
  {id:'lift', label:'Shadow depth', group:'Lighting', unit:'px', min:0, max:32, neutral:5, influence:[1,13,17]},

  {id:'radius', label:'Window corners', group:'Shape', unit:'px', min:0, max:38, neutral:5, influence:[2,6,24]},
  {id:'buttonRadius', label:'Button corners', group:'Shape', unit:'px', min:0, max:26, neutral:4, influence:[-3,4,18]},
  {id:'frame', label:'Frame width', group:'Shape', unit:'px', min:1, max:10, neutral:2, influence:[2,6,-1]},
  {id:'hit', label:'Control size', group:'Shape', unit:'px', min:28, max:48, neutral:32, influence:[-4,4,12]},

  {id:'bend', label:'Edge refraction', group:'Lens', unit:'px', min:0, max:20, neutral:0, influence:[0,0,20]},
  {id:'zoom', label:'Magnification', group:'Lens', unit:'%', min:0, max:40, neutral:0, influence:[0,0,38]},
  {id:'response', label:'Press response', group:'Lens', unit:'%', min:0, max:100, neutral:0, influence:[0,0,100]},

  {id:'inset', label:'Content inset', group:'Type & space', unit:'px', min:8, max:28, neutral:13, influence:[-3,4,10]},
  {id:'gap', label:'Item spacing', group:'Type & space', unit:'px', min:4, max:24, neutral:9, influence:[-3,4,8]},
  {id:'type', label:'Title size', group:'Type & space', unit:'px', min:18, max:34, neutral:22, influence:[-3,3,7]},
  {id:'weight', label:'Title weight', group:'Type & space', unit:'', min:400, max:800, step:50, neutral:500, influence:[130,-70,90]}
];
const materialGroups = [...new Set(materialControls.map(control => control.group))];

function snapControl(control, number) {
  const step = control.step || 1;
  return Math.max(control.min, Math.min(control.max, Math.round(number / step) * step));
}

const familySourceIndices = {
  original: [0,1,2],
  glass: [1,2],
  'xp-glass': [0,2]
};

function sourceIndices(direction) {
  return familySourceIndices[direction.family ?? 'original'];
}

function sourceValue(direction, control) {
  const preset = directions.find(d => d.id === direction.id);
  const value = sourceIndices(direction).reduce((total, i) =>
    total + (direction.mix[i] - preset.mix[i]) / 100 * control.influence[i],
    preset.tuning[control.id] ?? control.neutral);
  return snapControl(control, value);
}

function fineValue(direction, control) {
  return snapControl(control, sourceValue(direction, control) + (direction.trim?.[control.id] || 0));
}

function fineValues(direction) {
  return Object.fromEntries(materialControls.map(control => [control.id, fineValue(direction, control)]));
}
