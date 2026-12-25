const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require('node:path').join(__dirname,'../script.js'),'utf8');

function element(initial = {}) {
  const attrs = new Map(), classes = new Set(), events = new Map();
  return {
    ...initial, dataset: initial.dataset || {}, hidden: false,
    classList: {
      add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c),
      toggle: (c, state) => state ? classes.add(c) : classes.delete(c)
    },
    setAttribute: (key, value) => attrs.set(key,String(value)),
    getAttribute: key => attrs.get(key), removeAttribute: key => attrs.delete(key),
    addEventListener: (name, handler) => events.set(name,handler),
    trigger: (name, event = {}) => events.get(name)?.(event),
    focus() { this.focused = true; }, contains: target => target === this,
    getBoundingClientRect: () => ({top:1000})
  };
}
function setup(saved) {
  const root=element({dataset:{theme:'dark'},scrollHeight:3000});
  const theme=element(), symbol=element(), meta=element(), menu=element(), nav=element();
  const filterbar=element(), count=element(), year=element(), canvas=element({parentElement:element()});
  theme.querySelector=()=>symbol;
  menu.setAttribute('aria-expanded','false');
  const links=['home','work','skills','about','assistant','connect'].map(id=>element({hash:'#'+id}));
  const sections=links.map(link=>element({id:link.hash.slice(1)}));
  sections[0].getBoundingClientRect=()=>({top:0});
  nav.querySelectorAll=()=>links;
  const filters=['all','backend','web','mobile'].map(filter=>element({dataset:{filter}}));
  const cards=['backend web','backend web','mobile','backend web'].map(categories=>element({dataset:{categories}}));
  canvas.getContext=()=>null;
  const selectors={'.theme-toggle':theme,'meta[name="theme-color"]':meta,'.menu-toggle':menu,'#site-nav':nav,'.filterbar':filterbar,'.project-count':count,'#system-canvas':canvas};
  sections.forEach(section=>selectors['#'+section.id]=section);
  const document=element({documentElement:root,querySelector:key=>selectors[key],querySelectorAll:key=>({'.filter':filters,'.project-card':cards,'.reveal':[]})[key],getElementById:()=>year});
  const storage=new Map(saved?[['portfolio-theme',saved]]:[]);
  const window={matchMedia:()=>({matches:true,addEventListener(){}}),addEventListener(){},innerHeight:800,scrollY:0};
  vm.runInNewContext(source,{document,window,localStorage:{getItem:key=>storage.get(key),setItem:(key,value)=>storage.set(key,value)},Date,requestAnimationFrame(){}});
  return {root,theme,menu,nav,links,filters,cards,count,storage,document};
}
test('theme toggles, labels update, and a saved preference is restored',()=>{
  const ui=setup();
  assert.equal(ui.root.dataset.theme,'dark');
  ui.theme.trigger('click');
  assert.equal(ui.root.dataset.theme,'light');
  assert.equal(ui.theme.getAttribute('aria-label'),'Switch to dark theme');
  assert.equal(ui.storage.get('portfolio-theme'),'light');
  assert.equal(setup('light').root.dataset.theme,'light');
});
test('project category filters update visibility, status, and pressed state',()=>{
  const ui=setup();
  ui.filters[1].trigger('click');
  assert.deepEqual(ui.cards.map(c=>c.hidden),[false,false,true,false]);
  assert.equal(ui.count.textContent,'3 projects');
  assert.equal(ui.filters[1].getAttribute('aria-pressed'),'true');
  ui.filters[3].trigger('click');
  assert.deepEqual(ui.cards.map(c=>c.hidden),[true,true,false,true]);
  ui.filters[0].trigger('click');
  assert.ok(ui.cards.every(c=>!c.hidden));
});
test('mobile navigation opens and closes via link and Escape',()=>{
  const ui=setup();
  ui.menu.trigger('click');
  assert.equal(ui.menu.getAttribute('aria-expanded'),'true');
  assert.equal(ui.nav.classList.contains('open'),true);
  ui.links[1].trigger('click');
  assert.equal(ui.menu.getAttribute('aria-expanded'),'false');
  ui.menu.trigger('click');
  ui.document.trigger('keydown',{key:'Escape'});
  assert.equal(ui.menu.getAttribute('aria-expanded'),'false');
  assert.equal(ui.menu.focused,true);
});
