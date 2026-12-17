'use strict';
// Approximate public area budgets in square millimeters, rounded for the summary.
const form = document.querySelector('#estimate-form');
function updateEstimate(){
  const packet = 2.464 * Number(form.elements.packet.value);
  const logic = 0.152 * Number(form.elements.logic.value);
  const twoRows = form.elements.rows.value === '2';
  const core = (packet + 1.059 + logic) * 1.25;
  const withEdge = Math.sqrt(core) + (twoRows ? 0.56 : 0.36);
  const padMinimum = twoRows ? 1.71 : 2.979;
  const side = Math.max(withEdge, padMinimum);
  const answer = form.querySelector('.answer');
  answer.classList.toggle('over',side>3);
  answer.querySelector('b').textContent = side.toFixed(2) + ' mm';
  const delta = Math.abs(side-3);
  answer.querySelector('span').textContent =
    'per side · ' + (withEdge >= padMinimum ? 'Core and edge' : 'Pad spacing') +
    ' set the limit. ' + (delta<0.005 ? 'At the 3 mm target.' :
    delta.toFixed(2) + ' mm ' + (side>3 ? 'above' : 'below') + ' the 3 mm target.');
  form.querySelector('.components').textContent =
    'Packet memory ' + packet.toFixed(2) + ' mm² · Other memory 1.06 mm² · Logic ' +
    logic.toFixed(2) + ' mm² · Core including routing ' + core.toFixed(2) + ' mm²';
}
form.addEventListener('change', updateEstimate);
form.addEventListener('submit',e=>e.preventDefault());
form.hidden=false;
window.addEventListener('pageshow',updateEstimate);
updateEstimate();
