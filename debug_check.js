const vm = require('vm');
const fs = require('fs');
const code = fs.readFileSync('./app.js', 'utf8');

const winObj = { addEventListener: () => { }, scrollY: 0 };
const ctx = {
  localStorage: { getItem: () => null, setItem: () => { } },
  document: {
    getElementById: () => ({ innerHTML: '', style: {}, classList: { add: () => { }, remove: () => { } }, textContent: '' }),
    querySelectorAll: () => [],
    createElement: () => ({ style: { cssText: '' }, classList: { add: () => { }, remove: () => { } }, textContent: '', appendChild: () => { } }),
    head: { appendChild: () => { } },
    readyState: 'complete',
    addEventListener: () => { },
    body: { appendChild: () => { }, style: {} }
  },
  window: winObj,
  navigator: { clipboard: { writeText: () => Promise.resolve() } },
  setTimeout: () => { },
  console: console
};
ctx.window = winObj;
winObj.window = winObj;


try {
  vm.runInNewContext(code, ctx);
  console.log('✅ Script ran OK');
  console.log('ROADMAP length:', ctx.ROADMAP ? ctx.ROADMAP.length : 'undefined');
  console.log('renderModules:', typeof ctx.renderModules);
  console.log('openLesson:', typeof ctx.openLesson);
} catch (e) {
  console.error('❌ ERROR:', e.message);
  console.error('Stack:', e.stack.split('\n').slice(0, 8).join('\n'));
}
