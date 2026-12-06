// Each preview has its own popups. The collection and export choices are shared.
const exportFiles = ['Cover image', 'Thumbnail', 'Contact sheet'];
const exportDestinations = ['Design team', 'Print studio', 'Client review', 'Archive'];
const exportPlan = {
  collection: collections[0], format: 'PNG', scale: '1×', destination: '',
  files: new Set(exportFiles.slice(0, 2)), sections: {settings:true, files:true}, prepared: false
};

class PrismExport extends HTMLElement {
  static nextId = 0;
  prefix = 'export-' + ++PrismExport.nextId;
  activeOption = -1;

  connectedCallback() {
    const id = this.prefix;
    this.innerHTML = `
      <div class="export-toolbar"><h3>Export workspace</h3><button type="button" class="demo-button emphasized" data-review>Review export</button></div>
      <div class="export-layout">
        <nav class="export-sidebar" aria-label="Collections"><h4>Collections</h4>${collections.map(item =>
          `<button type="button" data-collection="${item.id}" title="${item.name}" aria-label="${item.name}"><img src="assets/${item.art}.jpg" alt=""><span>${item.name}</span></button>`).join('')}</nav>
        <div class="export-main">
          <header class="export-collection"><img alt=""><div><small></small><h4></h4></div></header>
          <details data-section="settings"><summary>Output settings</summary>
            <div class="export-fields">
              <label>File format<select data-format>${['PNG','JPEG','WebP'].map(format => `<option>${format}</option>`).join('')}</select></label>
              <div class="export-combo"><label for="${id}-destination">Destination</label>
                <div class="export-entry"><input id="${id}-destination" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-list" autocomplete="off" maxlength="60" placeholder="Choose or type"><button type="button" data-options tabindex="-1" aria-label="Show destinations"><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div>
                <ul id="${id}-list" role="listbox" aria-label="Destinations" hidden></ul>
              </div>
              <fieldset class="export-scale"><legend>Scale</legend><div>${['1×','2×','3×'].map(scale =>
                `<label><input type="radio" name="${id}-scale" value="${scale}">${scale}</label>`).join('')}
                <span class="export-help"><button type="button" aria-label="About scale" aria-describedby="${id}-tip">?</button>
                <span role="tooltip" id="${id}-tip" hidden>2× doubles the image width and height. The aspect ratio stays the same.</span></span>
              </div></fieldset>
            </div>
          </details>
          <details data-section="files"><summary><span>Included files</span><small data-count></small></summary>
            <fieldset class="export-checklist" aria-label="Included files">${exportFiles.map(file =>
              `<label><input type="checkbox" value="${file}">${file}</label>`).join('')}</fieldset>
          </details>
          <div class="export-alert" role="status"><span aria-hidden="true"></span><p></p></div>
        </div>
      </div>`;
    this.combo = this.querySelector('[role=combobox]');
    this.list = this.querySelector('[role=listbox]');
    this.help = this.querySelector('.export-help');
    this.tip = this.help.querySelector('[role=tooltip]');
    this.help.onpointerenter = event => { if (event.pointerType === 'mouse') this.tip.hidden = false; };
    this.help.onpointerleave = () => { if (!this.help.contains(document.activeElement)) this.tip.hidden = true; };
    this.help.querySelector('button').onfocus = () => { this.tip.hidden = false; };
    this.help.querySelector('button').onblur = () => { this.tip.hidden = true; };
    this.onclick = event => this.activate(event);
    this.oninput = event => this.edit(event.target);
    this.onkeydown = event => this.key(event);
    this.combo.onblur = event => {
      if (event.target === this.combo && !this.querySelector('.export-combo').contains(event.relatedTarget)) this.closeOptions();
    };
    this.list.onpointerdown = event => event.preventDefault();
    this.events = new AbortController();
    document.addEventListener('pointerdown',event => {
      if (!this.querySelector('.export-combo').contains(event.target)) this.closeOptions();
      if (!this.help.contains(event.target)) this.tip.hidden = true;
    }, {signal:this.events.signal});
    document.addEventListener('keydown',event => {
      if (event.key === 'Escape' && !this.tip.hidden) {
        this.tip.hidden = true;
        event.preventDefault();
      }
    }, {signal:this.events.signal});
    this.addEventListener('toggle',event => {
      const key = event.target.dataset.section;
      if (!key || exportPlan.sections[key] === event.target.open) return;
      exportPlan.sections[key] = event.target.open;
      this.syncAll();
    }, {capture:true,signal:this.events.signal});
    this.sync();
  }

  disconnectedCallback() { this.events.abort(); }

  syncAll() {
    document.querySelectorAll('prism-export').forEach(workspace => workspace.sync());
  }

  sync() {
    const plan = exportPlan, item = plan.collection;
    this.querySelectorAll('[data-collection]').forEach(button => {
      if (button.dataset.collection === item.id) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
    const heading = this.querySelector('.export-collection');
    const picture = heading.querySelector('img');
    const src = 'assets/' + item.art + '.jpg';
    if (picture.getAttribute('src') !== src) picture.src = src;
    heading.querySelector('small').textContent = item.medium;
    heading.querySelector('h4').textContent = item.name;
    this.querySelector('[data-format]').value = plan.format;
    if (this.combo.value !== plan.destination) this.combo.value = plan.destination;
    this.querySelectorAll('input[type=radio]').forEach(input => { input.checked = input.value === plan.scale; });
    this.querySelectorAll('input[type=checkbox]').forEach(input => { input.checked = plan.files.has(input.value); });
    this.querySelectorAll('[data-section]').forEach(el => { el.open = plan.sections[el.dataset.section]; });
    this.querySelector('[data-count]').textContent = plan.files.size + ' / ' + exportFiles.length;
    const notice = this.querySelector('.export-alert');
    const warning = !plan.files.size ? 'Select at least one file.' : !plan.destination.trim() ? 'Choose a destination before exporting.' : '';
    notice.dataset.tone = warning ? 'warning' : plan.prepared ? 'success' : 'info';
    notice.firstElementChild.textContent = warning ? '!' : plan.prepared ? '✓' : 'i';
    const message = warning || (plan.prepared ? 'Export plan prepared for ' + plan.destination.trim() + '.' : 'Ready to review your export.');
    if (notice.lastElementChild.textContent !== message) notice.lastElementChild.textContent = message;
  }

  edit(input) {
    if (input === this.combo) {
      exportPlan.destination = input.value;
      this.openOptions(true);
    } else if (input.matches('[data-format]')) exportPlan.format = input.value;
    else if (input.type === 'radio') exportPlan.scale = input.value;
    else if (input.type === 'checkbox') {
      if (input.checked) exportPlan.files.add(input.value);
      else exportPlan.files.delete(input.value);
    } else return;
    exportPlan.prepared = false;
    this.syncAll();
  }

  openOptions(filter) {
    const query = filter ? this.combo.value.trim().toLowerCase() : '';
    const matches = exportDestinations.filter(name => name.toLowerCase().includes(query));
    if (!matches.length) { this.closeOptions(); return; }
    this.activeOption = -1;
    this.combo.removeAttribute('aria-activedescendant');
    this.list.innerHTML = matches.map((name,i) =>
      `<li role="option" aria-selected="false" id="${this.prefix}-option-${i}">${name}</li>`).join('');
    this.list.hidden = false;
    this.combo.setAttribute('aria-expanded','true');
  }

  closeOptions() {
    this.list.hidden = true;
    this.combo.setAttribute('aria-expanded','false');
    this.combo.removeAttribute('aria-activedescendant');
    this.activeOption = -1;
  }

  chooseOption(option) {
    exportPlan.destination = option.textContent;
    exportPlan.prepared = false;
    this.closeOptions();
    this.syncAll();
    this.combo.focus();
  }

  key(event) {
    if (event.target !== this.combo || event.isComposing) return;
    if (event.key === 'Escape' && !this.list.hidden) {
      event.preventDefault();
      this.closeOptions();
    } else if (event.key === 'Enter' && !this.list.hidden) {
      event.preventDefault();
      if (this.activeOption >= 0) this.chooseOption(this.list.children[this.activeOption]);
      else this.closeOptions();
    } else if (['ArrowDown','ArrowUp'].includes(event.key)) {
      event.preventDefault();
      if (this.list.hidden) this.openOptions(false);
      const options = [...this.list.children], step = event.key === 'ArrowDown' ? 1 : -1;
      this.activeOption = this.activeOption < 0 ? (step > 0 ? 0 : options.length-1)
        : (this.activeOption + step + options.length) % options.length;
      options.forEach((option,i) => option.setAttribute('aria-selected',String(i === this.activeOption)));
      this.combo.setAttribute('aria-activedescendant', options[this.activeOption].id);
    }
  }

  activate(event) {
    if (event.target === this.combo && this.list.hidden) this.openOptions(false);
    const option = event.target.closest('[role=option]');
    if (option) { this.chooseOption(option); return; }
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-collection')) {
      exportPlan.collection = collections.find(item => item.id === button.dataset.collection);
      exportPlan.prepared = false;
      this.syncAll();
    } else if (button.hasAttribute('data-review')) this.openDrawer();
    else if (button.hasAttribute('data-options')) {
      this.combo.focus();
      if (this.list.hidden) this.openOptions(false); else this.closeOptions();
    } else if (this.help.contains(button)) this.tip.hidden = false;
  }

  openDrawer() {
    this.closeOptions();
    this.tip.hidden = true;
    const plan = exportPlan;
    const drawer = this.closest('prism-specimen').showDialog('Review export',
      `<img class="drawer-art" src="assets/${plan.collection.art}.jpg" alt="">
       <h4>${plan.collection.name}</h4>
       <dl class="drawer-spec"><dt>Format</dt><dd>${plan.format}</dd><dt>Scale</dt><dd>${plan.scale}</dd>
       <dt>Destination</dt><dd>${esc(plan.destination.trim()) || 'None selected'}</dd></dl>
       <h4>Included files</h4><ul>${exportFiles.filter(file => plan.files.has(file)).map(file => '<li>'+file+'</li>').join('') || '<li>None selected</li>'}</ul>
       <p class="drawer-warning" role="alert"></p><div class="dialog-actions">${demoButton('Close','close-demo')}
       <button type="button" class="demo-button emphasized" data-prepare>Prepare export</button></div>`);
    drawer.classList.add('export-drawer');
    const prepare = drawer.querySelector('[data-prepare]');
    const missing = !plan.files.size || !plan.destination.trim();
    prepare.disabled = missing;
    drawer.querySelector('[role=alert]').textContent = missing ? 'Select files and a destination to prepare this export.' : '';
    prepare.onclick = () => { plan.prepared = true; drawer.close(); this.syncAll(); };
  }
}
customElements.define('prism-export',PrismExport);
