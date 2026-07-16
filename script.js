const demo = document.querySelector('#badDemo');
const issueButton = document.querySelector('#toggleIssues');
const goodButton = document.querySelector('#toggleGood');

issueButton.addEventListener('click', () => {
  const nextState = !demo.classList.contains('show-issues');
  demo.classList.toggle('show-issues', nextState);
  issueButton.setAttribute('aria-pressed', String(nextState));
  issueButton.textContent = nextState ? '問題点を隠す' : '問題点を表示';
});

goodButton.addEventListener('click', () => {
  const nextState = !demo.classList.contains('is-good');
  demo.classList.toggle('is-good', nextState);

  if (nextState) {
    demo.classList.remove('show-issues');
    issueButton.setAttribute('aria-pressed', 'false');
    issueButton.textContent = '問題点を表示';
  }

  goodButton.setAttribute('aria-pressed', String(nextState));
  goodButton.textContent = nextState ? '悪い例に戻す' : '改善版に切り替える';
});
