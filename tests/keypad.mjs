import assert from 'node:assert/strict';

// Common cases for Chromium, the built site and the APK's bundled WebView.
// Existing pointer and touch tests cover hit targets independently.
export async function checkKeypad(page) {
  const outputs = await page.evaluate(() => {
    const get = id => document.querySelector('#' + id);
    const result = () => get('hw-menu').hidden ? get('hw-result').getAttribute('aria-label') : get('hw-menu').textContent;
    const press = sequence => {
      for (const key of sequence.split(' ').flatMap(token => /^\d+$/.test(token) ? [...token] : token)) {
        document.querySelector('[data-hw-key="' + key + '"]').click();
      }
      return result();
    };
    const reset = () => press('on shift mode 3 equals');
    reset();
    const answers = {
      constant: press('alpha ln equals'),
      radians: press('ac shift exp shift ans 2 equals'),
      grads: press('ac shift exp shift ans 3 equals'),
      statements: [press('ac 2 add 3 alpha integral ans mul 4 alpha integral ans sub 5 equals'),press('equals'),press('equals')],
      legacy: [press('ac 2 shift comma 3 equals'),press('equals')],
      dms: press('ac 2 dms 45 dms 30 dms sub 1 dms 20 dms 40 dms equals'),
      decimal: press('dms'),
      fraction: press('ac 123456789 fraction 123456791 equals'),
      exact: press('fraction'),
      rounded: press('ac mode mode mode mode mode 1 3 10 div 3 equals shift 0 mul 3 equals'),
      explicitAns: press('ac 10 div 3 equals shift 0 ans rparen mul 3 equals'),
      explicitValue: press('ac 10 div 3 equals shift 0 1 div 3 rparen mul 3 equals'),
    };
    reset();
    answers.iteration = [press('1 equals lparen ans add 2 div ans rparen div 2 equals'),press('equals'),press('equals')];
    const original = Math.random;
    try {
      let sample = .1239;
      Math.random = () => sample;
      answers.first = press('ac 1000 mul shift decimal equals');
      sample = .4569;
      answers.second = press('equals');
    } finally { Math.random = original; }
    press('ac sin del');
    answers.deleted = get('hw-expression').value;
    answers.syntax = press('ac 2 add mul 4 equals');
    press('left');
    answers.position = get('hw-expression').selectionStart;
    answers.fixed = press('del equals');
    press('ac 1 fraction 2 add mul 3 equals right');
    answers.afterFraction = get('hw-expression').selectionStart;
    answers.args = press('ac sin 2 comma 3 rparen equals');
    answers.full = press('ac mode mode 1 shift mode 1 equals 1 shift comma 5000 mplus 2 mplus');
    answers.kept = press('ac shift 1 3 equals');
    reset();
    answers.old = press('25 shift rcl negative ac 2 mul alpha negative equals ac 35 shift rcl negative ac up up');
    answers.live = press('ac rcl negative');
    reset();
    return answers;
  });
  assert.deepEqual(outputs, {
    constant:'2.718281828', radians:'180', grads:'2.827433388',
    statements:['5','20','15'], legacy:['2','3'], dms:'1°24′50″', decimal:'1.413888889',
    fraction:'0.9999999838', exact:'123456789/123456791', rounded:'9.999', explicitAns:'9.999', explicitValue:'0.999',
    iteration:['1.5','1.416666667','1.414215686'], first:'123', second:'456',
    deleted:'', syntax:'Syntax ERROR', position:2, fixed:'6', afterFraction:4, args:'Arg ERROR',
    full:'Data Full', kept:'5000', old:'50', live:'35',
  });
}
