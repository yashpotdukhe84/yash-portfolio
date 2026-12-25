const assert=require('node:assert/strict');
const {test}=require('node:test');
const {answer,projects}=require('../assistant.js');
const {searchItems,cartTotal,inventory,catalog,expenseTotal}=require('../demos/demo.js');
test('assistant knows only the four public portfolio projects',()=>{
  assert.equal(projects.length,4);
  assert.deepEqual(projects.map(p=>p.id),['classic','pocket','safevoice','neuromart']);
  assert.equal(answer('Tell me about Classic Business Models').lastProject,'classic');
  assert.equal(answer('What is safvoic?').lastProject,'safevoice');
  assert.equal(answer('Tell me about neruomart').lastProject,'neuromart');
  assert.equal(answer('What is Pocket?').lastProject,'pocket');
});
test('assistant supplies all demo links and differentiates preview from hosted app',()=>{
  const reply=answer('Show live demos');
  assert.equal(reply.links.length,5);
  assert.equal(reply.links.filter(l=>l.href.startsWith('demos/')).length,4);
  assert.ok(reply.links.some(l=>l.href==='https://pocket-yash-expenses.onrender.com/'));
  assert.match(reply.text,/not full backend deployments/);
});
test('assistant uses project follow-up context and handles out-of-scope requests',()=>{
  const first=answer('Tell me about SAFEVOICE');
  const next=answer('What is the tech stack?',first.lastProject);
  assert.match(next.text,/React Native/);
  assert.equal(next.lastProject,'safevoice');
  assert.match(answer('Where is its demo?',next.lastProject).text,/does not record audio/);
  assert.match(answer('What is the population of Mars?').text,/only answer from the portfolio/);
});
test('assistant answers skill, profile, and certification questions',()=>{
  assert.match(answer('What are Yash\'s skills?').text,/Spring Boot/);
  assert.match(answer('Who is Yash?').text,/AI & Data Science/);
  assert.match(answer('Show certifications').text,/Azure AI Fundamentals/);
});
test('sample product demos implement search, category filtering and cart totals',()=>{
  assert.equal(searchItems(inventory,'motorcycle').length,2);
  assert.equal(searchItems(inventory,'','Classic cars').length,2);
  assert.equal(searchItems(catalog,'','Electronics').length,2);
  assert.equal(searchItems(catalog,'missing').length,0);
  assert.equal(cartTotal({1:2,2:1}),4297);
  assert.equal(cartTotal({}),0);
});

test('Pocket sample expense totals aggregate and filter by category',()=>{
 const items=[{category:'Food',amount:120},{category:'Travel',amount:80},{category:'Food',amount:30}];
 assert.equal(expenseTotal(items),230);
 assert.equal(expenseTotal(items,'Food'),150);
 assert.equal(expenseTotal(items,'Travel'),80);
});
