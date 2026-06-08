(function () {
  const inputNum  = document.getElementById('inputNum');
  const inputBase = document.getElementById('inputBase');
  const resultVal = document.getElementById('resultVal');
  const btn       = document.getElementById('convertBtn');

  function convert() {
    const num  = parseInt(inputNum.value, 10);
    const base = parseInt(inputBase.value, 10);

    resultVal.classList.remove('error', 'anim');

    if (inputNum.value === '' || inputBase.value === '') {
      show('—', false);
      return;
    }
    if (isNaN(num)) {
      show('NÚMERO INVÁLIDO', true);
      return;
    }
    if (isNaN(base) || base < 2 || base > 36) {
      show('BASE: 2–36', true);
      return;
    }

    const result = num.toString(base).toUpperCase();
    show(result, false);
  }

  function show(text, isError) {
    resultVal.textContent = text;
    resultVal.classList.toggle('error', isError);
    void resultVal.offsetWidth;
    if (!isError) resultVal.classList.add('anim');
  }

  btn.addEventListener('click', convert);
  [inputNum, inputBase].forEach(el =>
    el.addEventListener('keydown', e => { if (e.key === 'Enter') convert(); })
  );
})();