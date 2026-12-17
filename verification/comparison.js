'use strict';
const common = document.querySelector('#common');
const sizes = [...document.querySelectorAll('[name=strength]')];
function showResults() {
  const selected = sizes.findIndex(input => input.checked);
  const offset = selected * 4 + (common.checked ? 2 : 0);
  const subset = common.checked ? ' · shared positions' : '';
  document.querySelector('#chart-heading').textContent =
    'Recovery of ' + sizes[selected].value + '-count pulses' + subset;
  document.querySelectorAll('.result').forEach(row => {
    const counts = row.dataset.counts.split(',').map(Number);
    const hits = counts[offset], total = counts[offset + 1];
    const percent = 100 * hits / total;
    row.querySelector('.track div').style.width = percent + '%';
    row.querySelector('b').textContent = percent.toFixed(1) + '%';
    row.querySelector('.fraction span').textContent =
      hits.toLocaleString('en-US') + ' / ' + total.toLocaleString('en-US');
  });
}
document.querySelector('#options').hidden = false;
document.querySelector('#options').addEventListener('change', showResults);
window.addEventListener('pageshow', showResults);
showResults();
