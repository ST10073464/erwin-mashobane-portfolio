const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const guide = require('../js/guide-data.js');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('main site and Studio offer page-specific suggested questions', () => {
  assert.ok(guide.suggestions('main').some(question => question.includes('skills and experience')));
  assert.ok(guide.suggestions('studio').some(question => question.includes('LifeSync')));
  assert.notDeepEqual(guide.suggestions('main'), guide.suggestions('studio'));
});

test('prepared questions resolve to their relevant answers', () => {
  const cases = [
    ['What are the answers based on?', 'own experience'],
    ['Are its answers hardcoded?', 'hardcoded'],
    ['Do you keep adding features to the website?', 'serve its purpose'],
    ['What skills and experience does Erwin have?', 'front-end skills'],
    ['What is Erwin learning?', 'Diploma in Information Technology'],
    ['Is Erwin willing to learn new tools?', 'open to learning new tools'],
    ['What experience does Erwin have?', 'Document Assistant'],
    ['What projects have you built and tested?', 'RaceDay'],
    ['Tell me about LifeSync', 'Android lifestyle app'],
    ['Can you build a chatbot using a paid API?', 'paid API'],
    ['Who created this website?', 'I created and built this portfolio website']
  ];
  for (const [question, expected] of cases) {
    assert.ok(guide.answer(question).includes(expected), `unexpected answer for: ${question}`);
  }
});

test('unknown questions use the learning fallback', () => {
  assert.match(guide.answer('What is Erwin’s favorite movie?'), /willing to learn/);
});

test('both pages load the prepared-answer module before the chat UI', () => {
  for (const page of ['index.html', 'studio.html']) {
    const html = read(page);
    assert.match(html, /guide-data\.js/);
    assert.match(html, /guide\.js\?v=/);
    assert.ok(html.indexOf('guide-data.js') < html.indexOf('guide.js?v='));
  }
});

test('chat history uses tab-session storage, not persistent local storage', () => {
  const source = read('js/guide.js');
  assert.match(source, /sessionStorage/);
  assert.doesNotMatch(source, /localStorage/);
});
