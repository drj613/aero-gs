// Every mounted specimen reads the same session data so a comparison shows the same UI state.
const examples = {
  sheet: {label:'Component sheet', caption:'Components'},
  export: {label:'Export workspace', caption:'Export'},
  library: {label:'Cards & lists', caption:'Collections'},
  form: {label:'Forms & inputs', caption:'Preferences'},
  navigation: {label:'Navigation', caption:'File browser'},
  feedback: {label:'Feedback & dialogs', caption:'Handoff'}
};
const collections = [
  {id:'field', name:'Field studies', medium:'Landscape', art:'meadow', description:'Planting rows, color blocks, and gravel paths seen from above.'},
  {id:'coast', name:'Coastal forms', medium:'Print', art:'spindle', description:'Cut-paper shapes, sun-faded inks, and architectural curves.'},
  {id:'glass', name:'Glass studies', medium:'Material', art:'facet', description:'A collection of folded glass, reflections, and translucent finishes.'}
];
const folders = {
  Library: {folders:['Design','Photography']},
  Design: {folders:['Print','Materials']},
  Print: {assets:['coast']},
  Materials: {assets:['glass']},
  Photography: {assets:['field']}
};
const tasks = ['Review the layout','Check keyboard focus','Approve the color palette'];
const settings = {name:'Project library', view:'grid', thumbnails:true};
const demo = {
  query:'', layoutOverrides:{}, settings:{...settings}, draft:{...settings}, formNotice:'',
  path:['Library'], checked:[true,false,false], published:false
};

function examplePicker() {
  return Object.entries(examples).map(([id,example]) =>
    '<option value="'+id+'">'+esc(example.label)+'</option>').join('');
}
function demoButton(label, action, primary=false) {
  return '<button type="button" class="demo-button'+(primary?' emphasized':'')+'" data-command="'+action+'">'+label+'</button>';
}
function assetButton(asset) {
  return '<button class="asset-card" data-asset="'+asset.id+'">' +
    (demo.settings.thumbnails ? '<img src="assets/'+asset.art+'.jpg" alt="">' : '') +
    '<span class="asset-copy"><strong>'+asset.name+'</strong><small>'+asset.medium+'</small></span></button>';
}
function cabinetAssetButton(asset) {
  const initials=asset.name.split(' ').map(word=>word[0]).join('').toUpperCase();
  const mark=demo.settings.thumbnails ? '<span class="cabinet-mark" aria-hidden="true">'+esc(initials)+'</span>' : '';
  return '<button type="button" class="asset-card cabinet-item" data-asset="'+asset.id+'">'+mark+
    '<strong>'+esc(asset.name)+'</strong><span class="cabinet-description">'+esc(asset.description)+'</span>'+
    '<span class="cabinet-tag">'+esc(asset.medium)+'</span><span class="cabinet-arrow" aria-hidden="true">↗</span></button>';
}
function assetsMarkup(cabinetLayout) {
  const query=demo.query.trim().toLowerCase();
  const matches=collections.filter(a=>(a.name+' '+a.medium).toLowerCase().includes(query));
  return matches.length ? matches.map(cabinetLayout ? cabinetAssetButton : assetButton).join('') :
    '<p class="demo-empty" role="status">No collections match this search.</p>';
}
function libraryExample(cabinetLayout,direction) {
  const layout=demo.layoutOverrides[cabinetLayout ?? 'standard'] ?? cabinetLayout ?? demo.settings.view;
  return '<h3>'+esc(demo.settings.name)+'</h3><div class="demo-tools">' +
    '<label class="demo-search">'+icon('search')+'<input type="search" data-field="query" aria-label="Search collections" placeholder="Search collections" value="'+esc(demo.query)+'"></label>' +
    '<div class="view-switch" role="group" aria-label="Collection layout">'+['grid','list'].map(view =>
      '<button data-view="'+view+'" aria-label="'+(view==='grid'?'Grid':'List')+' view" aria-pressed="'+(layout===view)+'">'+icon(view)+'</button>').join('')+'</div></div>' +
    (['xpg-herbarium','xpg-hillside'].includes(direction) ? fieldGroup('Collections','<div class="asset-grid '+layout+'">'+assetsMarkup(cabinetLayout)+'</div>') :
      '<div class="asset-grid '+layout+'">'+assetsMarkup(cabinetLayout)+'</div>');
}
const folderArt={Library:'meridian',Design:'spindle',Print:'spindle',Materials:'facet',Photography:'meadow'};

function collectionPreview(strip=false) {
  const items=strip ? collections : [collections[0]];
  return '<div class="collection-preview'+(strip?' preview-strip':' preview-plate')+'" role="group" aria-label="Collection preview">'+items.map(asset=>
    '<button type="button" data-asset="'+asset.id+'"><img src="assets/'+asset.art+'.jpg" alt=""><span>'+asset.name+'</span></button>').join('')+'</div>';
}
function collectionHeading(title,direction) {
  const preview=direction==='spindle' || direction==='xpg-lightbox' ? collectionPreview(direction==='xpg-lightbox') : '';
  return '<h3>'+title+'</h3>'+preview;
}
function fieldGroup(name,content) {
  return '<fieldset class="spec-group"><legend>'+name+'</legend>'+content+'</fieldset>';
}
function formExample(layout,direction) {
  const d=demo.draft;
  const name='<label>Library name<input data-field="name" type="text" required maxlength="32" value="'+esc(d.name)+'"></label>';
  const view='<label>Default layout<select data-field="view"><option value="grid" '+(d.view==='grid'?'selected':'')+'>Card grid</option><option value="list" '+(d.view==='list'?'selected':'')+'>List</option></select></label>';
  const toggle='<label class="switch-line"><input type="checkbox" role="switch" data-field="thumbnails" '+(d.thumbnails?'checked':'')+'><span>Show image previews</span></label>';
  const fields=direction==='xpg-herbarium'
    ? fieldGroup('Collection', '<div class="field-pair">'+name+'</div>')+fieldGroup('Display','<div class="field-pair">'+view+'</div>'+toggle)
    : fieldGroup('Library preferences','<div class="field-pair">'+name+view+'</div>'+toggle);
  return collectionHeading('Library settings',direction)+'<form class="demo-form">'+fields+
    '<div class="form-footer"><span role="status" class="form-notice">'+esc(demo.formNotice)+'</span><button class="demo-button emphasized">Apply changes</button></div></form>';
}
function folderContents(name) {
  const node=folders[name], count=(node.folders||node.assets).length;
  return count+' '+(node.folders?'folder':'collection')+(count===1?'':'s');
}
function addressPath(ledger) {
  return demo.path.map((name,i)=>{
    const current=i===demo.path.length-1;
    const part=current ? '<span aria-current="page">'+name+'</span>' : '<button data-level="'+i+'">'+name+'</button>';
    if (!ledger) return part;
    const children=folders[name].folders;
    if(!children) return part;
    const options=children.map(child=>'<button data-route="'+[...demo.path.slice(0,i+1),child].join('/')+'">'+child+'</button>').join('');
    return part+'<details class="path-branch"><summary aria-label="Folders in '+name+'">'+icon('next')+'</summary><div>'+options+'</div></details>';
  }).join(ledger?'':'<span class="crumb-sep" aria-hidden="true">/</span>');
}
function navigationExample(layout,direction) {
  const current=demo.path.at(-1),folder=folders[current],ledger=direction==='ledger';
  const places=['xpg-hillside','tidal'].includes(direction)
    ? '<aside class="nav-places"><h4>Places</h4>'+['Library','Library/Design/Print','Library/Design/Materials','Library/Photography'].map(path=>
      '<button data-route="'+path+'" '+(path===demo.path.join('/')?'aria-current="location"':'')+'>'+icon('folder')+path.split('/').at(-1)+'</button>').join('')+'</aside>' : '';
  const rows=(folder.folders||[]).map(name=>'<button class="folder-row" data-folder="'+name+'" aria-label="'+name+'">'+
    (['spindle','xpg-lightbox'].includes(direction)?'<img src="assets/'+folderArt[name]+'.jpg" alt="">':icon('folder'))+
    '<span>'+name+'</span><small>'+folderContents(name)+'</small>'+icon('next')+'</button>').join('');
  const files=(folder.assets||[]).map(id=>assetButton(collections.find(a=>a.id===id))).join('');
  const body='<div class="folder-list">'+rows+'</div>'+(files?'<div class="asset-grid list">'+files+'</div>':'');
  const heading=rows?'Folders':'Collections';
  return '<nav class="breadcrumbs" aria-label="Folder path">'+(direction==='xpg-hillside'?'<b>Address</b>':'')+addressPath(ledger)+'</nav>'+
    '<div class="nav-body">'+places+'<div class="nav-document">'+(direction==='xpg-herbarium'?fieldGroup(heading,body):'<h3>'+heading+'</h3>'+body)+'</div></div>';
}
function feedbackExample(layout,direction) {
  const count=demo.checked.filter(Boolean).length;
  const heading=collectionHeading('Design handoff',direction);
  if(demo.published) return heading+'<div class="review-board"><div class="demo-notice" role="status">'+icon('check')+'<strong>Handoff published.</strong></div><div class="review-actions">'+demoButton('Start a new review','restart')+'</div></div>';
  const progress='<label class="progress-label">Review progress <span>'+count+' of '+tasks.length+'</span><progress value="'+count+'" max="'+tasks.length+'"></progress></label>';
  const checks='<div class="task-list">'+tasks.map((name,i)=>'<label><input type="checkbox" data-task="'+i+'" '+(demo.checked[i]?'checked':'')+'>'+name+'</label>').join('')+'</div>';
  return heading+'<div class="review-board">'+progress+fieldGroup('Handoff checklist',checks)+
    '<div class="review-actions"><button type="button" class="demo-button emphasized" data-command="review" '+(count!==tasks.length?'disabled':'')+'>Publish handoff</button></div></div>';
}
const exampleContent = {sheet:()=>'<h3>Component sheet</h3><prism-catalog></prism-catalog><prism-export></prism-export>', export:()=>'<prism-export></prism-export>', library:libraryExample, form:formExample, navigation:navigationExample, feedback:feedbackExample};

function captionGlyph(action) {
  const paths={collapse:'M3 12h10',maximize:'M2 3h12v10H2z M2 5h12',restore:'M5 3h9v8h-2 M2 6h9v8H2z M2 8h9',close:'m3 3 10 10 M13 3 3 13'};
  return '<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="'+paths[action]+'"/></svg>';
}
class PrismSpecimen extends HTMLElement {
  connectedCallback() {
    this.render();
    this.onclick = event => this.clickControl(event);
    this.oninput = event => this.editField(event);
    this.onsubmit = event => {
      if (!event.target.matches('.demo-form')) return;
      event.preventDefault();
      const field=event.target.querySelector('[data-field="name"]');
      if (!field.value.trim()) {
        field.setCustomValidity('Enter a library name.');
        field.reportValidity();
        return;
      }
      demo.draft.name=demo.draft.name.trim();
      demo.settings={...demo.draft};
      demo.layoutOverrides[this.dataset.cabinetLayout ?? 'standard']=demo.settings.view;
      demo.formNotice='Changes applied.';
      this.refreshAll('.demo-form button');
    };
  }
  render() {
    const kind=this.dataset.example;
    const luna=this.dataset.direction==='xpg-hillside';
    const maximized=!!this.querySelector('.max-preview[open]');
    const captionControls=luna ? '<span class="caption-controls"><button type="button" data-window="collapse" aria-expanded="true" aria-label="Minimize preview">'+captionGlyph('collapse')+
      '</button><button type="button" data-window="maximize" aria-label="'+(maximized?'Restore window':'Maximize preview')+'">'+captionGlyph(maximized?'restore':'maximize')+
      '</button><button type="button" data-window="close" aria-label="Close preview">'+captionGlyph('close')+'</button></span>' : '';
    const direction=this.dataset.direction;
    const body=exampleContent[kind](this.dataset.cabinetLayout,direction);
    const container=this.querySelector('.max-preview[open]') || this;
    container.innerHTML='<article class="spec-window"><header class="spec-caption">'+icon('layers')+
      '<span>Studio</span><span class="caption-rule" aria-hidden="true"></span>'+examples[kind].caption+captionControls+
      '</header><div class="spec-content">'+body+'</div></article>'+(luna ? '<button type="button" class="reopen-window" data-window="open" hidden>Reopen preview</button>' : '');
  }
  refreshAll(focusSelector) {
    document.querySelectorAll('prism-specimen').forEach(element=>element.render());
    this.querySelector(focusSelector)?.focus({preventScroll:true});
  }
  editField(event) {
    const input=event.target;
    if (input.hasAttribute('data-task')) {
      demo.checked[Number(input.dataset.task)]=input.checked;
      this.refreshAll('[data-task="'+input.dataset.task+'"]');
      return;
    }
    const field=input.dataset.field;
    if (!field) return;
    if (field==='query') {
      demo.query=input.value;
      document.querySelectorAll('prism-specimen[data-example="library"]').forEach(element=>{
        const search=element.querySelector('[data-field="query"]');
        if (search!==input) search.value=demo.query;
        element.querySelector('.asset-grid').innerHTML=assetsMarkup(element.dataset.cabinetLayout);
      });
      return;
    }
    demo.draft[field]=input.type==='checkbox'?input.checked:input.value;
    input.setCustomValidity('');
    demo.formNotice='';
    document.querySelectorAll('prism-specimen[data-example="form"]').forEach(element=>{
      element.querySelector('.form-notice').textContent='';
      const peer=element.querySelector('[data-field="'+field+'"]');
      if (peer!==input) {
        if (input.type==='checkbox') peer.checked=input.checked;
        else peer.value=input.value;
        peer.setCustomValidity('');
      }
    });
  }
  showDialog(title,content) {
    const dialog=document.createElement('dialog');
    dialog.className='spec-dialog';
    dialog.setAttribute('aria-label',title);
    dialog.innerHTML='<div class="spec-content"><h3>'+esc(title)+'</h3>'+content+'</div>';
    dialog.addEventListener('close',()=>dialog.remove(),{once:true});
    this.append(dialog);
    dialog.showModal();
    return dialog;
  }
  clickControl(event) {
    const button=event.target.closest('button');
    if (!button) return;
    if (button.dataset.route) {
      demo.path=button.dataset.route.split('/');
      this.refreshAll('.folder-row, .asset-card');
      return;
    }
    if (button.dataset.window) {
      const article=this.querySelector('.spec-window');
      const content=article.querySelector('.spec-content');
      const collapse=article.querySelector('[data-window=collapse]');
      const reopen=this.querySelector('.reopen-window');
      const maximizer=article.querySelector('[data-window=maximize]');
      const expanded=this.querySelector('.max-preview[open]');
      if (button.dataset.window==='maximize' && !expanded) {
        const dialog=document.createElement('dialog');
        dialog.className='max-preview';
        dialog.setAttribute('aria-label','Maximized preview');
        this.append(dialog);
        dialog.append(article,reopen);
        if(content.hidden) collapse.click();
        maximizer.setAttribute('aria-label','Restore window');
        maximizer.innerHTML=captionGlyph('restore');
        dialog.addEventListener('close',()=>{
          const current=dialog.querySelector('[data-window=maximize]');
          current.setAttribute('aria-label','Maximize preview');
          current.innerHTML=captionGlyph('maximize');
          this.prepend(...dialog.children);
          dialog.remove();
          const focusTarget=this.querySelector('.spec-window').hidden?this.querySelector('.reopen-window'):current;
          focusTarget.focus({preventScroll:true});
        },{once:true});
        dialog.showModal();
        maximizer.focus();
        return;
      }
      if(expanded) expanded.close();
      if(button.dataset.window==='maximize') return;
      if (button.dataset.window==='collapse') {
        content.hidden=!content.hidden;
        collapse.setAttribute('aria-expanded',String(!content.hidden));
        collapse.setAttribute('aria-label',content.hidden?'Restore preview':'Minimize preview');
        collapse.innerHTML=captionGlyph(content.hidden?'restore':'collapse');
      } else {
        article.hidden=button.dataset.window==='close';
        reopen.hidden=!article.hidden;
        if (!article.hidden && content.hidden) collapse.click();
        (article.hidden?reopen:collapse).focus();
      }
      return;
    }
    const {view,asset,level,folder,command}=button.dataset;
    if (view) {
      const cabinetLayout=this.dataset.cabinetLayout;
      demo.layoutOverrides[cabinetLayout ?? 'standard']=view;
      document.querySelectorAll('prism-specimen[data-example="library"]').forEach(el=>{
        if (el.dataset.cabinetLayout!==cabinetLayout) return;
        el.querySelector('.asset-grid').className='asset-grid '+view;
        el.querySelector('.view-switch').dataset.travel=String(event.detail>0);
        el.querySelectorAll('[data-view]').forEach(option=>option.setAttribute('aria-pressed',String(option.dataset.view===view)));
      });
    } else if (asset) {
      const item=collections.find(a=>a.id===asset);
      this.showDialog(item.name,'<img class="asset-detail" src="assets/'+item.art+'.jpg" alt=""><p>'+
        item.description+'</p><div class="dialog-actions">'+demoButton('Close','close-demo')+'</div>');
    } else if (level!==undefined || folder) {
      if (folder) demo.path.push(folder);
      else demo.path=demo.path.slice(0,Number(level)+1);
      this.refreshAll('.folder-row, .asset-card');
    } else if (command==='review') {
      this.showDialog('Publish handoff?','<p>All three checks are complete. Publish this example handoff?</p><div class="dialog-actions">'+
        demoButton('Cancel','close-demo')+demoButton('Publish','publish',true)+'</div>');
    } else if (command==='close-demo') {
      button.closest('dialog').close();
    } else if (command==='publish') {
      button.closest('dialog').close();
      demo.published=true;
      this.refreshAll('[data-command="restart"]');
    } else if (command==='restart') {
      demo.published=false;
      demo.checked=tasks.map(()=>false);
      this.refreshAll('[data-task="0"]');
    }
  }
}
customElements.define('prism-specimen',PrismSpecimen);
