const directions = [...additionalDirections, ...aeroGlassDirections, ...xpGlassDirections];
const legacyDirections = new Map([
  ['meadow','xpg-hillside'], ['nocturne','xpg-lightbox'], ['meridian','xpg-herbarium'],
  ['facet','ledger'], ['cabinet-gallery','iris'], ['cabinet-explorer','ledger']
]);
function findDirection(id) {
  return directions.find(d=>d.id===(legacyDirections.get(id) ?? id));
}
const sources = ['Windows XP','Windows 7','Liquid Glass'];
const inks = ['#6b9d48','#4984c9','#967ac3'];
const colors = {'#3876ca':'Cornflower','#188fa7':'Teal','#518854':'Fern','#8974bd':'Lilac','#b55b37':'Copper','#566171':'Slate','#675bdc':'Iris violet','#245b9e':'Sapphire','#376a92':'Steel blue','#14775f':'Signal green','#788543':'Olive leaf','#74749e':'Silver violet'};
const icons = {
  compare:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12 4v16"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  sliders:'<path d="M3 7h7m4 0h7M3 17h11m4 0h3"/><circle cx="12" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',
  reset:'<path d="M3 9a9 9 0 1 1 1 8M3 4v5h5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  check:'<path d="m5 12 4.5 4.5L19 7"/>', prev:'<path d="m14 6-6 6 6 6"/>',next:'<path d="m9 6 6 6-6 6"/>',
  layers:'<rect x="3" y="3" width="8" height="8" rx="1"/><rect x="14" y="3" width="7" height="8" rx="1"/><rect x="3" y="14" width="8" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  grid:'<rect x="3" y="4" width="7" height="7" rx="1"/><rect x="14" y="4" width="7" height="7" rx="1"/><path d="M3 15h7m4 0h7"/>',
  list:'<path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1"/>',
  folder:'<path d="M3 6a1 1 0 0 1 1-1h6l2 3h8a1 1 0 0 1 1 1v10H3z"/>',
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'
};
const $ = id=>document.getElementById(id);
const icon = key=>'<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=icon(i.dataset.icon));
const clone = d=>({...d,mix:[...d.mix],trim:{...d.trim}});
const drafts = Object.fromEntries(directions.map(d=>[d.id,clone(d)]));
const params = new URLSearchParams(location.search);
let active = findDirection(params.get('variant'))?.id ?? directions[0].id;
if (legacyDirections.has(params.get('variant'))) {
  const url=new URL(location.href);
  url.searchParams.set('variant',active);
  try { history.replaceState(null,'',url); } catch {}
}
let saved=[];
try {
  const entries = JSON.parse(localStorage.getItem('prism-studio-mixes') || '[]');
  let migrated=false;
  for (const entry of entries) {
    const preset = findDirection(entry?.id);
    if (!preset || typeof entry.label !== 'string' || !Object.hasOwn(colors, entry.color) ||
        !Array.isArray(entry.mix) || entry.mix.length !== 3 ||
        !entry.mix.every(v => Number.isInteger(v) && v >= 0 && v <= 100)) continue;
    const trim = {};
    for (const control of materialControls) {
      const offset = entry.trim?.[control.id];
      if (Number.isFinite(offset) && Math.abs(offset) <= control.max - control.min) trim[control.id] = offset;
    }
    const enabled=sourceIndices(preset);
    const mix=entry.mix.map((value,index)=>enabled.includes(index) ? value : 0);
    if (entry.id!==preset.id) { entry.id=preset.id; entry.mix=mix; migrated=true; }
    saved.push({...preset, label:entry.label, mix, color:entry.color, trim});
  }
  if (migrated) localStorage.setItem('prism-studio-mixes',JSON.stringify(entries));
} catch {}
let selectedGroup = materialGroups[0];
const get = ()=>drafts[active];
const esc = s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function directionArtwork(d, className) {
  if (d.family==='xp-glass' || d.cabinetLayout) return '<span class="'+className+' direction-cover '+d.id+'" aria-hidden="true"></span>';
  return '<img class="'+className+'" src="assets/'+d.id+'.jpg" alt="">';
}
function material(d){
  const v = fineValues(d);
  const variables = {
    accent:d.color, round:v.radius+'px', fog:v.opacity/100, backing:v.content/100,
    blur:v.blur+'px', tint:v.tint+'%', gloss:v.gloss/100, 'rim-strength':v.rim/100,
    bevel:v.bevel+'px', lift:v.lift+'px', 'button-radius':v.buttonRadius+'px',
    'photo-filter':lensFilter(v.bend), 'lens-zoom':1+v.zoom/100, response:v.response/100,
    frame:v.frame+'px', hit:v.hit+'px', inset:v.inset+'px', gap:v.gap+'px',
    'title-size':v.type+'px', 'title-weight':v.weight, wall:'var(--direction-wall, url(assets/'+d.id+'.jpg))'
  };
  return Object.entries(variables).map(([key,value])=>'--'+key+':'+value).join(';');
}
let selectedExample = Object.hasOwn(examples,params.get('example')) ? params.get('example') : 'sheet';
$('example').innerHTML = $('modal-example').innerHTML = examplePicker();
function selectExample(value) {
  selectedExample=value;
  $('example').value=$('modal-example').value=value;
  document.querySelectorAll('prism-specimen').forEach(element=>{
    element.dataset.example=value;
    element.render();
  });
  const url=new URL(location.href);
  url.searchParams.set('example',value);
  try { history.replaceState(null,'',url) } catch {}
}
$('example').onchange=$('modal-example').onchange=event=>selectExample(event.target.value);
$('example').value=$('modal-example').value=selectedExample;
function siblings(d) {
  return directions.filter(preset => preset.family === d.family);
}
function neighbor(d,step) {
  const peers=siblings(d);
  const i=peers.findIndex(preset=>preset.id===d.id);
  return peers[(i+step+peers.length)%peers.length];
}
function scene(d, showPager=true, appearance){
  const peers=siblings(d);
  const i=peers.findIndex(o=>o.id===d.id);
  return '<div class="scene '+d.id+'"'+(appearance?' data-appearance="'+appearance+'"':'')+' style="'+material(d)+'"><prism-specimen data-direction="'+d.id+'"'+(d.cabinetLayout?' data-cabinet-layout="'+d.cabinetLayout+'"':'')+' data-example="'+selectedExample+'"></prism-specimen>'+(showPager?'<div class="scene-foot"><div><small>0'+(i+1)+' / '+String(peers.length).padStart(2,'0')+'</small><b>'+d.name+'</b></div><div class="pager"><button data-action="prev" aria-label="Previous direction">'+icon('prev')+'</button><button data-action="next" aria-label="Next direction">'+icon('next')+'</button></div></div>':'')+'</div>';
}
function choose(id){
  active=id;
  const u=new URL(location.href); u.searchParams.set('variant',id);
  try{history.replaceState(null,'',u)}catch{}
  render();
  const rail = $('choices');
  const selected = rail.querySelector('[aria-pressed="true"]').getBoundingClientRect();
  const viewport = rail.getBoundingClientRect();
  if (selected.left < viewport.left) rail.scrollLeft += selected.left - viewport.left - 8;
  if (selected.right > viewport.right) rail.scrollLeft += selected.right - viewport.right + 8;
  if ($('modal').open&&$('modal-body').className==='expanded')$('modal-body').innerHTML=scene(get());
}
function cycle(n){choose(neighbor(get(),n).id)}
document.querySelector('.family-picker').onclick=event=>{
  const button=event.target.closest('[data-family]');
  if (!button || button.getAttribute('aria-pressed')==='true') return;
  const first=directions.find(d=>(d.family || 'original')===button.dataset.family);
  choose(first.id);
};
function render(){
  const peers=siblings(get());
  document.querySelectorAll('[data-family]').forEach(button=>{
    button.setAttribute('aria-pressed',String(button.dataset.family===(get().family||'original')));
  });
  $('direction-count').textContent=String(peers.length).padStart(2,'0');
  $('preview-name').textContent=get().name;
  $('preview-design').textContent=get().description;
  $('choices').innerHTML=peers.map(d=>'<button class="choice" data-id="'+d.id+'" aria-pressed="'+(d.id===active)+'">' + directionArtwork(d,'thumb') + '<span><strong>'+d.name+'</strong><small>'+d.note+'</small></span>'+(d.id===active?'<span class="choice-check">'+icon('check')+'</span>':'')+'</button>').join('');
  $('scene').innerHTML=scene(get());
  $('blends').innerHTML=sourceIndices(get()).map(i=>'<div style="--ink:'+inks[i]+'"><div class="range-title"><label for="blend'+i+'"><span class="chip"></span>'+sources[i]+'</label><output for="blend'+i+'" id="out'+i+'">'+get().mix[i]+'%</output></div><input class="range" type="range" id="blend'+i+'" data-index="'+i+'" value="'+get().mix[i]+'" min="0" max="100" style="--value:'+get().mix[i]+'%"></div>').join('');
  $('colors').innerHTML=Object.entries(colors).map(([c,name])=>'<button aria-label="'+name+' accent" title="'+name+'" aria-pressed="'+(get().color===c)+'" class="swatch" data-color="'+c+'" style="--color:'+c+'"></button>').join('');
  renderFineControls();
  updateStatus();
  $('count').textContent=saved.length;
}
function renderFineControls() {
  $('control-groups').innerHTML = materialGroups.map(group =>
    '<button type="button" data-group="' + group + '" aria-pressed="' +
    (group === selectedGroup) + '">' + group + '</button>').join('');
  $('fine-sliders').innerHTML = materialControls.filter(c => c.group === selectedGroup).map(c =>
    '<div class="fine-control"><div class="range-title"><label for="fine-' + c.id + '">' +
    c.label + '</label><span class="fine-value"><button hidden class="trim-reset" data-clear="' +
    c.id + '" aria-label="Reset ' + c.label.toLowerCase() + ' to source mix">' + icon('reset') +
    '</button><output for="fine-' + c.id + '" id="value-' + c.id + '"></output></span></div>' +
    '<input type="range" class="range" id="fine-' + c.id + '" data-control="' + c.id +
    '" min="' + c.min + '" max="' + c.max + '" step="' + (c.step || 1) + '"></div>').join('');
  updateFineControls();
}

function updateFineControls() {
  for (const control of materialControls.filter(c => c.group === selectedGroup)) {
    const value = fineValue(get(), control);
    const input = $('fine-' + control.id);
    const label = value + control.unit;
    input.value = value;
    input.style.setProperty('--value', (value-control.min)/(control.max-control.min)*100+'%');
    input.setAttribute('aria-valuetext', label);
    $('value-' + control.id).value = label;
    const reset = $('fine-sliders').querySelector('[data-clear="' + control.id + '"]');
    reset.hidden = !get().trim[control.id];
    reset.title = 'Return to source mix (' + sourceValue(get(),control) + control.unit + ')';
  }
}
$('control-groups').onclick = event => {
  const button = event.target.closest('[data-group]');
  if (!button) return;
  selectedGroup = button.dataset.group;
  renderFineControls();
  $('control-groups').querySelector('[aria-pressed="true"]').focus();
};
$('fine-sliders').onclick = event => {
  const reset = event.target.closest('[data-clear]');
  if (!reset) return;
  delete get().trim[reset.dataset.clear];
  updateFineControls();
  $('scene').firstElementChild.style.cssText = material(get());
  updateStatus();
  $('fine-' + reset.dataset.clear).focus();
};
$('fine-sliders').oninput = event => {
  const control = materialControls.find(c => c.id === event.target.dataset.control);
  const d = get();
  d.trim[control.id] = Number(event.target.value) - sourceValue(d, control);
  updateFineControls();
  $('scene').firstElementChild.style.cssText = material(d);
  updateStatus();
};
function updateStatus(){
 const d=get(),original=directions.find(o=>o.id===active);
 $('mix-status').textContent=d.name+' / '+(d.mix.join()===original.mix.join()&&d.color===original.color&&!Object.values(d.trim).some(Boolean)?'Original mix':'Custom mix');
}
$('choices').onclick=e=>{const b=e.target.closest('[data-id]');if(b){choose(b.dataset.id);$('choices').querySelector('[aria-pressed="true"]').focus()}};
$('blends').oninput=e=>{
 const i=Number(e.target.dataset.index),v=Number(e.target.value);
 get().mix[i]=v;updateFineControls();e.target.style.setProperty('--value',v+'%');$('out'+i).value=v+'%';
 $('scene').firstElementChild.style.cssText=material(get());updateStatus();
};
$('colors').onclick=e=>{
 const b=e.target.closest('[data-color]');if(!b)return;
 get().color=b.dataset.color;
 document.querySelectorAll('.swatch').forEach(s=>s.setAttribute('aria-pressed',s===b));
 $('scene').firstElementChild.style.cssText=material(get());updateStatus();
};
$('reset').onclick=()=>{drafts[active]=clone(directions.find(d=>d.id===active));render()};
document.addEventListener('click',event=>{
  const button=event.target.closest('.pager [data-action]');
  if (!button) return;
  cycle(button.dataset.action==='prev'?-1:1);
  const container=$('modal').open?$('modal-body'):$('scene');
  container.querySelector('[data-action="'+button.dataset.action+'"]').focus();
});
document.addEventListener('keydown',e=>{
 if(!$('work').hidden&&(!$('modal').open||$('modal-body').className==='expanded')&&!e.altKey&&!e.ctrlKey&&!e.metaKey&&!e.target.closest('prism-specimen,input,select,textarea,[contenteditable]')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();cycle(e.key==='ArrowLeft'?-1:1)}
});
function modal(title,cls,content){
 delete $('modal-body').dataset.align;
 $('modal-example').hidden=!['comparison','expanded'].includes(cls);
 $('modal').className=cls==='save-form'?'save-modal':'';$('modal-title').textContent=title;$('modal-body').className=cls;$('modal-body').innerHTML=content;$('modal').showModal();
}
$('close').onclick=()=>$('modal').close();
$('modal').addEventListener('click',e=>{if(e.target===$('modal')&&!e.target.matches(':hover'))$('modal').close()});
$('expand').onclick=()=>modal('Live preview','expanded',scene(get()));
function compareOptions(){
 return [...directions.map(d=>({value:d.id,label:d.name,mix:drafts[d.id]})),...saved.map((d,i)=>({value:'saved'+i,label:d.label+' (saved)',mix:d}))];
}
const appearancePicker = $('appearance');
appearancePicker.value = document.documentElement.dataset.appearance || 'system';
appearancePicker.addEventListener('change', () => {
  document.documentElement.dataset.appearance = appearancePicker.value;
  try { localStorage.setItem('prism-studio-appearance', appearancePicker.value) } catch {}
});

function currentAppearance() {
  if (appearancePicker.value !== 'system') return appearancePicker.value;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function sourceReadout(direction, labels=['XP','Aero','Glass'], separator=' · ') {
  return sourceIndices(direction).map(i=>labels[i]+' '+direction.mix[i]+'%').join(separator);
}
function mixReadout(direction) {
  return sourceReadout(direction)+' · '+colors[direction.color];
}
function fineReadout(d) {
  return materialControls.map(c => c.label+' '+fineValue(d,c)+c.unit).join(' · ');
}
function side(value, index, appearance) {
  const options = compareOptions();
  const direction = options.find(option => option.value === value).mix;
  const label = index ? 'Right' : 'Left';
  const choices = options.map(option =>
    '<option value="' + option.value + '"' + (option.value === value ? ' selected' : '') + '>' +
    esc(option.label) + '</option>'
  ).join('');
  const modes = ['light', 'dark'].map(mode =>
    '<option value="' + mode + '"' + (mode === appearance ? ' selected' : '') + '>' +
    (mode === 'light' ? 'Light' : 'Dark') + '</option>'
  ).join('');
  return '<section class="compare-side"><div class="compare-pickers">' +
    '<select class="compare-direction" aria-label="' + label + ' direction">' + choices + '</select>' +
    '<select class="compare-mode" aria-label="' + label + ' appearance">' + modes + '</select></div>' +
    scene(direction, false, appearance) + '<p class="readout">' + mixReadout(direction) + '</p><details class="compare-details"><summary>Fine settings</summary><p>'+fineReadout(direction)+'</p></details></section>';
}
$('compare').onclick = () => {
  const appearance = currentAppearance();
  const sections={all:'Entire sheet',commands:'Buttons',cards:'Cards',inputs:'Inputs & selection',table:'Table & pagination',tabs:'Tabs',status:'Status & disclosure',export:'Export workspace'};
  const alignment='<label class="compare-alignment">Compare section <select data-align>'+Object.entries(sections).map(([key,name])=>'<option value="'+key+'">'+name+'</option>').join('')+'</select></label>';
  modal('Compare directions', 'comparison',
    alignment+side(active, 0, appearance) + side(neighbor(get(),1).id, 1, appearance));
};
$('modal-body').addEventListener('change', event => {
  if (event.target.matches('[data-align]')) {
    $('modal-body').dataset.align=event.target.value;
    return;
  }
  const section = event.target.closest('.compare-side');
  if (!section || !event.target.matches('.compare-pickers select')) return;
  const direction = section.querySelector('.compare-direction').value;
  const appearance = section.querySelector('.compare-mode').value;
  const mix = compareOptions().find(option => option.value === direction).mix;
  section.querySelector('.scene').outerHTML = scene(mix, false, appearance);
  section.querySelector('.readout').textContent = mixReadout(mix);
  section.querySelector('.compare-details p').textContent = fineReadout(mix);
});
$('save').onclick=()=>{
 modal('Save mix','save-form','<form><label for="mix-name">Mix name</label><input id="mix-name" maxlength="60" required value="'+get().name+' mix"><button class="primary" type="submit">Save mix</button></form>');$('mix-name').select();
 $('modal-body').querySelector('form').onsubmit=e=>{e.preventDefault();const label=$('mix-name').value.trim();if(!label){$('mix-name').focus();return}saved.push({...clone(get()),label});const stored=persist();$('modal').close();render();$('mix-status').textContent=stored?'Saved “'+label+'”':'Saved for this session. Browser storage is unavailable.'};
};
function persist(){try{localStorage.setItem('prism-studio-mixes',JSON.stringify(saved.map(({id,label,mix,color,trim})=>({id,label,mix,color,trim}))));return true}catch{return false}}
function showSaved(open){
 $('saved').hidden=!open;$('work').hidden=open;$('work-tab').classList.toggle('active',!open);$('saved-tab').classList.toggle('active',open);
 $('count').textContent=saved.length;
 if(!open)return;
 $('saved-list').className=saved.length?'saved-grid':'';
 $('saved-list').innerHTML=saved.length?saved.map((d,i)=>'<article class="saved-card panel">' + directionArtwork(d,'saved-cover') + '<div class="details"><h2>'+esc(d.label)+'</h2><p class="readout">'+d.name+' · '+sourceReadout(d)+'</p><div class="row"><button class="secondary" data-load="'+i+'">Open mix</button><button class="text-button" data-remove="'+i+'">Remove</button></div></div></article>').join(''):'<div class="panel empty"><h2>No saved mixes yet</h2><p>Choose a direction and use Save mix to keep your settings here.</p><button class="secondary" data-return>Open playground</button></div>';
}
$('saved-list').onclick=e=>{const b=e.target.closest('button');if(!b)return;if('load' in b.dataset){const d=saved[+b.dataset.load];drafts[d.id]=clone(d);choose(d.id);showSaved(false)}else if('remove' in b.dataset){saved.splice(+b.dataset.remove,1);persist();showSaved(true)}else showSaved(false)};
$('work-tab').onclick=$('back').onclick=()=>showSaved(false);$('saved-tab').onclick=()=>showSaved(true);
render();
$('recipe').onclick=async()=>{
 const d=get();
 const text=d.name+' · '+d.note+' · '+currentAppearance()+' mode'+'\n'+sourceReadout(d,sources,' / ')+'\nAccent: '+colors[d.color]+' ('+d.color.toUpperCase()+')'+'\n'+fineReadout(d);
 try{
   await navigator.clipboard.writeText(text);
   $('mix-status').textContent='Copied '+d.name+' recipe';
 }catch{
   modal('Mix recipe','recipe-dialog','<label for="recipe-text">Copy these settings</label><textarea id="recipe-text" readonly>'+esc(text)+'</textarea>');
   $('recipe-text').select();
 }
};
