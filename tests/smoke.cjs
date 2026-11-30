const fs = require('node:fs');
const html = fs.readFileSync('index.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)].map(x => x[1]);
if (!scripts.length) throw new Error('No inline application script found');
for (const [i, script] of scripts.entries()) {
  try { new Function(script); }
  catch (e) { throw new Error('Inline script ' + (i + 1) + ' has a syntax error: ' + e.message); }
}
const required = ['home','schedule','library','quiz','assistant','rewards','progress','start','end','qSubject','qChapter','qCount','importBox'];
for (const id of required) {
  if (!new RegExp('id=["\\\\\\']' + id + '["\\\\\\']').test(html)) throw new Error('Missing required UI element: ' + id);
}
for (const fn of ['generatePlan','addTask','addLesson','startQuiz','importQuestions','sendChat','copyCard','exportData','restoreData']) {
  if (!html.includes('function ' + fn + '(')) throw new Error('Missing application function: ' + fn);
}
console.log('PASS: inline JavaScript parses; required pages, controls, and actions exist.');
