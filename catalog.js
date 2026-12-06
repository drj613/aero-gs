const sheetStatuses = ['Draft', 'In review', 'Ready'];
const sampleItems = [
  ['Field studies','meadow','Ready','Photography'],
  ['Coastal forms','spindle','In review','Print'],
  ['Glass studies','facet','Draft','Materials'],
  ['Contour atlas','meridian','Ready','Illustration'],
  ['Signal traces','relay','In review','Graphics'],
  ['Night study','nocturne','Draft','Photography']
];
const catalog = {
  items:sampleItems.map(([name,art,status,medium],id)=>({id,name,art,status,medium,pinned:id===1})),
  nextId:sampleItems.length, selected:1, removed:null, notice:'', tab:'Details',
  query:'', filter:'All', compact:false, ascending:true, cardView:'grid', page:0, height:88, details:false
};
const rowsPerPage=3;
const selectedItem=()=>catalog.items.find(item=>item.id===catalog.selected);
function visibleRows() {
  const query=catalog.query.trim().toLowerCase();
  return catalog.items.filter(item=>(catalog.filter==='All'||item.status===catalog.filter)&&
    (item.name+' '+item.medium).toLowerCase().includes(query))
    .sort((a,b)=>catalog.ascending?a.name.localeCompare(b.name):b.name.localeCompare(a.name));
}
function badge(status) {
  const tone={'Draft':'neutral','In review':'review','Ready':'ready'}[status];
  return '<span class="sheet-badge '+tone+'"><i aria-hidden="true"></i>'+status+'</span>';
}
function sheetButton(action,label,variant='',attributes='') {
  return '<button type="button" class="demo-button '+variant+'" data-sheet="'+action+'" '+attributes+'>'+label+'</button>';
}
function commandRow() {
  const item=selectedItem();
  return '<div class="sheet-actions">'+[
    sheetButton('create',icon('plus')+' New item','emphasized'),
    sheetButton('inspect','Inspect','',item?'':'disabled'),
    sheetButton('pin',item?.pinned?'Pinned':'Pin item','outlined','aria-pressed="'+Boolean(item?.pinned)+'" '+(item?'':'disabled')),
    sheetButton('remove','Remove','danger',item?'':'disabled'),
    sheetButton('undo','Undo','quiet',catalog.removed?'':'disabled'),
    sheetButton('next',icon('next'),'square','aria-label="Select next item" title="Select next item" '+(catalog.items.length>1?'':'disabled'))
  ].join('')+'</div>';
}
function cardSamples(withFilmstrip=false) {
  const item=selectedItem(), ready=catalog.items.filter(i=>i.status==='Ready').length;
  const media=item?'<button type="button" class="sheet-media" data-sheet="inspect">'+photoPreview(item.art)+'<span class="sheet-media-caption">'+
    '<strong>'+esc(item.name)+'</strong><small>'+esc(item.medium)+'</small></span></button>':'<div class="sheet-media sheet-empty">No item selected</div>';
  return '<div class="sheet-cards">'+media+(withFilmstrip?filmstrip():'')+'<div class="sheet-metric"><span>Ready for handoff</span><strong>'+ready+
    '<small> / '+catalog.items.length+'</small></strong><progress aria-label="Items ready for handoff" value="'+ready+'" max="'+Math.max(1,catalog.items.length)+'"></progress></div>'+
    '<button class="sheet-summary" data-sheet="pins"><span class="sheet-symbol">'+icon('layers')+'</span><span><strong>Pinned items</strong><small>'+
    catalog.items.filter(i=>i.pinned).length+' in collection</small></span>'+icon('next')+'</button></div>';
}
function tableSample() {
  const rows=visibleRows(), pages=Math.max(1,Math.ceil(rows.length/rowsPerPage));
  catalog.page=Math.min(catalog.page,pages-1);
  const start=catalog.page*rowsPerPage;
  const body=rows.slice(start,start+rowsPerPage).map(item=>'<tr><td><button type="button" data-pick="'+item.id+'" aria-pressed="'+
    (item.id===catalog.selected)+'">'+esc(item.name)+'</button></td><td>'+badge(item.status)+'</td></tr>').join('');
  return '<table class="sheet-table'+(catalog.compact?' compact':'')+'"><thead><tr><th scope="col" aria-sort="'+(catalog.ascending?'ascending':'descending')+
    '"><button type="button" data-sheet="sort">Name '+(catalog.ascending?'↑':'↓')+'</button></th><th scope="col">Status</th></tr></thead><tbody>'+
    (body||'<tr><td colspan="2" class="sheet-empty">No matching items</td></tr>')+'</tbody></table><div class="sheet-page"><span>'+rows.length+' items</span><div>'+
    sheetButton('previousPage',icon('prev'),'square','aria-label="Previous page" '+(catalog.page===0?'disabled':''))+
    '<span>'+ (catalog.page+1)+' / '+pages+'</span>'+sheetButton('nextPage',icon('next'),'square','aria-label="Next page" '+(catalog.page+1===pages?'disabled':''))+'</div></div>';
}
const detailTabs=['Details','Activity'];
function tabContent() {
  const item=selectedItem();
  return catalog.tab==='Activity'
    ? '<p>'+esc(catalog.notice || 'Collection opened for review.')+'</p>'
    : item?'<dl><div><dt>Item</dt><dd>'+esc(item.name)+'</dd></div><div><dt>Medium</dt><dd>'+esc(item.medium)+
      '</dd></div><div><dt>Status</dt><dd>'+badge(item.status)+'</dd></div></dl>':'<p>No item selected.</p>';
}
function itemPanel(instance) {
  const which=catalog.tab;
  return '<div class="sheet-tabs" role="tablist" aria-label="Item information">'+detailTabs.map(name=>{
    const selected=name===which;
    return '<button role="tab" id="sheet-'+instance+'-'+name+'" aria-controls="sheet-'+instance+'-panel" aria-selected="'+
      selected+'" tabindex="'+(selected?0:-1)+'" data-sheet-tab="'+name+'">'+name+'</button>';
  }).join('')+'<span class="tab-lens" aria-hidden="true"><span class="tab-labels">'+detailTabs.map(name=>'<span>'+name+'</span>').join('')+
    '</span></span></div><div class="sheet-tab-panel" id="sheet-'+instance+'-panel" role="tabpanel" tabindex="0" aria-labelledby="sheet-'+instance+'-'+which+'">'+tabContent()+'</div>';
}
function heightControl() {
  return '<span class="lens-range"><span class="range-path" aria-hidden="true"><span class="range-thumb"><span class="range-optic"><span class="range-image"></span></span></span></span>'+
    '<input type="range" data-sheet-field="height" min="52" max="144" value="'+catalog.height+'"></span>';
}
function galleryCardHeading() {
  const choices=['grid','list'].map(view=>'<button type="button" data-card-view="'+view+
    '" aria-label="'+(view==='grid'?'Card grid':'Card list')+'" aria-pressed="'+(catalog.cardView===view)+'">'+icon(view)+'</button>');
  return '<div class="card-heading"><h4>Cards</h4><div class="view-switch" role="group" aria-label="Card layout">'+choices.join('')+'</div></div>';
}

function filmstrip() {
  const items=catalog.items.map(item=>'<button type="button" data-film data-pick="'+item.id+'" aria-pressed="'+
    (item.id===catalog.selected)+'"><img src="assets/'+item.art+'.jpg" alt=""><span>'+esc(item.name)+'</span></button>');
  return '<div class="film-browser"><button type="button" data-film-step="-1" aria-label="Scroll photographs left">'+icon('prev')+'</button>'+
    '<div class="sheet-filmstrip" role="group" aria-label="Choose a photograph">'+items.join('')+'</div>'+
    '<button type="button" data-film-step="1" aria-label="Scroll photographs right">'+icon('next')+'</button></div>';
}

class PrismCatalog extends HTMLElement {
  connectedCallback() {
    this.render();
    this.onclick=event=>this.activate(event);
    this.onkeydown=event=>{
      if (!event.target.matches('[data-sheet-tab]') || !['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) return;
      event.preventDefault();
      const direction=event.key==='ArrowLeft'?-1:1;
      const next=(detailTabs.indexOf(event.target.dataset.sheetTab)+direction+detailTabs.length)%detailTabs.length;
      const index={Home:0,End:detailTabs.length-1}[event.key] ?? next;
      this.selectTab(detailTabs[index],false);
    };
    this.oninput=event=>this.changeField(event);
    this.addEventListener('toggle',this.syncDisclosure,true);
  }
  disconnectedCallback() {
    this.filmObserver?.disconnect();
    this.removeEventListener('toggle',this.syncDisclosure,true);
  }
  updateFilmArrows() {
    const strip=this.querySelector('.sheet-filmstrip');
    if (!strip) return;
    this.querySelector('[data-film-step="-1"]').disabled=strip.scrollLeft<1;
    this.querySelector('[data-film-step="1"]').disabled=strip.scrollLeft+strip.clientWidth>=strip.scrollWidth-1;
  }
  syncHeight() {
    this.style.setProperty('--thumbnail-height',catalog.height+'px');
    this.style.setProperty('--range-fraction',(catalog.height-52)/92);
  }
  render() {
    const filmOffset=this.querySelector('.sheet-filmstrip')?.scrollLeft ?? 0;
    this.syncHeight();
    const preset=findDirection(this.closest('prism-specimen').dataset.direction);
    const sections={
      commands:'<h4>Buttons</h4>'+commandRow()+'<div class="sheet-alert" role="status">'+
      (catalog.notice?icon('check')+esc(catalog.notice):'')+'</div>',
      cards:(preset.id==='iris' ? galleryCardHeading() : '<h4>Cards</h4>')+cardSamples(preset.id==='xpg-lightbox'),
      inputs:'<h4>Inputs & selection</h4><div class="sheet-fields"><label class="sheet-field">Search items<span class="demo-search">'+icon('search')+
      '<input type="search" data-sheet-field="query" value="'+esc(catalog.query)+'" placeholder="Name or medium"></span></label>'+
      '<fieldset class="sheet-radio"><legend>Filter by status</legend>'+['All',...sheetStatuses].map(status=>
        '<label><input type="radio" name="status-'+this.instance+'" data-sheet-field="filter" value="'+status+'" '+(catalog.filter===status?'checked':'')+'>'+status+'</label>').join('')+'</fieldset>'+
      '<label class="switch-line"><input type="checkbox" role="switch" data-sheet-field="compact" '+(catalog.compact?'checked':'')+'>Compact rows</label>'+
      '<label class="sheet-field">Image height <output>'+catalog.height+' px</output>'+heightControl()+'</label></div>',
      table:'<h4>Table & pagination</h4><div class="sheet-results">'+tableSample()+'</div>',
      tabs:'<h4>Tabs</h4>'+itemPanel(this.instance),
      status:'<h4>Status & disclosure</h4><div class="sheet-statuses">'+sheetStatuses.map(badge).join('')+'</div>'+
      '<details class="sheet-disclosure" '+(catalog.details?'open':'')+'><summary>Collection summary</summary><p>'+catalog.items.length+
      ' items · '+catalog.items.filter(i=>i.pinned).length+' pinned · '+catalog.items.filter(i=>i.status==='Ready').length+' ready for handoff</p></details>'
    };
    const order=this.closest('.compare-side') ? Object.keys(sections) : new Set([...preset.sheetLead,...Object.keys(sections)]);
    this.innerHTML=Array.from(order,key=>'<section class="sample-'+key+'">'+sections[key]+'</section>').join('');
    this.filmObserver?.disconnect();
    const strip=this.querySelector('.sheet-filmstrip');
    if(strip) {
      strip.scrollLeft=filmOffset;
      strip.onscroll=()=>this.updateFilmArrows();
      this.filmObserver ??= new ResizeObserver(()=>this.updateFilmArrows());
      this.filmObserver.observe(strip);
      this.updateFilmArrows();
    }
  }
  static nextInstance=0;
  instance=++PrismCatalog.nextInstance;
  syncDisclosure(event) {
    if (!event.target.matches('.sheet-disclosure')||!event.target.isConnected) return;
    catalog.details=event.target.open;
    document.querySelectorAll('.sheet-disclosure').forEach(el=>{if(el.open!==catalog.details)el.open=catalog.details});
  }
  refresh(selector) {
    document.querySelectorAll('prism-catalog').forEach(el=>el.render());
    const target=this.querySelector(selector) || this.querySelector('[data-sheet="create"]');
    target?.focus({preventScroll:true});
  }
  changeField(event) {
    const input=event.target,field=input.dataset.sheetField;
    if (!field) return;
    if(field==='height')catalog.height=Number(input.value);
    if(field==='compact')catalog.compact=input.checked;
    if(field==='query'||field==='filter') { catalog[field]=input.value; catalog.page=0; }
    document.querySelectorAll('prism-catalog').forEach(el=>{
      const peer=el.querySelector('[data-sheet-field="'+field+'"]'+(field==='filter'?'[value="'+catalog.filter+'"]':''));
      if(field==='height') {
        el.syncHeight();
        el.querySelector('output').value=catalog.height+' px';
      } else el.querySelector('.sheet-results').innerHTML=tableSample();
      if(peer===input)return;
      if(field==='compact'||field==='filter')peer.checked=input.checked;
      else peer.value=input.value;
    });
  }
  dialog(title,body) { return this.closest('prism-specimen').showDialog(title,body); }
  createItem() {
    const dialog=this.dialog('New item','<form class="sheet-editor"><label>Name<input name="name" required maxlength="50" autofocus></label>'+
      '<label>Medium<select name="medium"><option>Photography</option><option>Print</option><option>Materials</option></select></label>'+
      '<label>Notes<textarea name="notes" rows="2" maxlength="200"></textarea></label><div class="dialog-actions">'+
      demoButton('Cancel','close-demo')+'<button class="demo-button emphasized">Create</button></div></form>');
    dialog.querySelector('form').onsubmit=event=>{
      event.preventDefault();
      const fields=event.currentTarget.elements, name=fields.name.value.trim();
      if(!name){fields.name.setCustomValidity('Enter a name.');fields.name.reportValidity();fields.name.oninput=()=>fields.name.setCustomValidity('');return;}
      const medium=fields.medium.value, id=catalog.nextId++;
      catalog.items.push({id,name,medium,notes:fields.notes.value.trim(),art:{Photography:'meadow',Print:'spindle',Materials:'facet'}[medium],status:'Draft',pinned:false});
      catalog.selected=id;catalog.notice='Created '+name+'.';catalog.filter='All';catalog.query='';
      catalog.page=Math.floor(visibleRows().findIndex(item=>item.id===id)/rowsPerPage);
      dialog.close();this.refresh('[data-sheet="create"]');
    };
  }
  selectTab(name,animate) {
    catalog.tab=name;
    document.querySelectorAll('prism-catalog').forEach(el=>{
      const tabs=el.querySelector('.sheet-tabs');
      tabs.dataset.travel=String(animate);
      tabs.querySelectorAll('[role=tab]').forEach(tab=>{
        const selected=tab.dataset.sheetTab===name;
        tab.setAttribute('aria-selected',String(selected));
        tab.tabIndex=selected?0:-1;
      });
      const panel=el.querySelector('.sheet-tab-panel');
      panel.setAttribute('aria-labelledby','sheet-'+el.instance+'-'+name);
      panel.innerHTML=tabContent();
    });
    this.querySelector('[data-sheet-tab="'+name+'"]').focus({preventScroll:true});
  }
  activate(event) {
    const button=event.target.closest('button');
    if (!button) return;
    if (button.dataset.filmStep) {
      const strip=this.querySelector('.sheet-filmstrip');
      strip.scrollLeft+=Number(button.dataset.filmStep)*strip.clientWidth*.8;
      return;
    }
    if (button.dataset.cardView) {
      catalog.cardView=button.dataset.cardView;
      document.querySelectorAll('.card-heading .view-switch').forEach(group=>{
        group.dataset.travel=String(event.detail>0);
        group.querySelectorAll('[data-card-view]').forEach(option=>{
          option.setAttribute('aria-pressed',String(option.dataset.cardView===catalog.cardView));
        });
      });
      return;
    }
    if (button.dataset.sheetTab) {this.selectTab(button.dataset.sheetTab,event.detail>0);return;}
    const item=selectedItem(),action=button.dataset.sheet;
    if(button.hasAttribute('data-pick')) {
      catalog.selected=Number(button.dataset.pick);
      const container=button.hasAttribute('data-film') ? '.sheet-filmstrip' : '.sheet-table';
      this.refresh(container+' [data-pick="'+catalog.selected+'"]');
      return;
    }
    switch(action) {
      case 'create': this.createItem();return;
      case 'inspect':
        this.dialog(item.name,'<img class="asset-detail" src="assets/'+item.art+'.jpg" alt=""><p>'+esc(item.notes||item.medium)+' · '+esc(item.status)+'</p><div class="dialog-actions">'+demoButton('Close','close-demo')+'</div>');return;
      case 'pins':
        this.dialog('Pinned items','<ul class="sheet-pins">'+(catalog.items.filter(i=>i.pinned).map(i=>'<li>'+esc(i.name)+'</li>').join('')||'<li>No pinned items</li>')+'</ul><div class="dialog-actions">'+demoButton('Close','close-demo')+'</div>');return;
      case 'remove': {
        const dialog=this.dialog('Remove item?','<p>Remove “'+esc(item.name)+'” from this sample collection?</p><div class="dialog-actions">'+demoButton('Cancel','close-demo')+
          '<button class="demo-button danger" data-confirm>Remove item</button></div>');
        dialog.querySelector('[data-confirm]').onclick=()=>{
          catalog.removed=item;catalog.items=catalog.items.filter(i=>i!==item);catalog.selected=catalog.items[0]?.id;
          catalog.notice='Removed '+item.name+'.';dialog.close();this.refresh('[data-sheet="undo"]');
        };return;
      }
      case 'undo': catalog.items.push(catalog.removed);catalog.selected=catalog.removed.id;catalog.notice='Restored '+catalog.removed.name+'.';catalog.removed=null;break;
      case 'pin': item.pinned=!item.pinned;catalog.notice=(item.pinned?'Pinned ':'Unpinned ')+item.name+'.';break;
      case 'next': catalog.selected=catalog.items[(catalog.items.indexOf(item)+1)%catalog.items.length].id;break;
      case 'sort': catalog.ascending=!catalog.ascending;catalog.page=0;break;
      case 'previousPage': catalog.page--;break;
      case 'nextPage': catalog.page++;break;
      default:return;
    }
    this.refresh('[data-sheet="'+action+'"]:not(:disabled)');
  }
}
customElements.define('prism-catalog',PrismCatalog);
