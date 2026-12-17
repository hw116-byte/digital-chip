'use strict';
const table = JSON.parse(document.querySelector('#values').textContent);
const controls = document.querySelector('#compare');
const comma = number => number.toLocaleString('en-US');
const ratio = (hits,total) => (100*hits/total).toFixed(1);
function updateComparison(){
  const data = new FormData(controls);
  const family = data.get('family'), subset = data.get('subset'), level = Number(data.get('level'));
  const records = table[family][subset][level];
  const tight = data.get('tight') === 'on';
  const values = [];
  for(const [idx,row] of [...document.querySelectorAll('#results .result')].entries()){
    const numbers = records[idx];
    row.hidden = !numbers;
    if(!numbers) continue;
    const [wide,total,narrow] = numbers;
    const hits = tight ? narrow : wide;
    const fraction = ratio(hits,total);
    row.querySelector('.track div').style.width = fraction + '%';
    row.querySelector('.fraction b').textContent = fraction + '%';
    row.querySelector('.fraction span').textContent = comma(hits) + ' / ' + comma(total);
    values.push(100*hits/total);
  }
  document.querySelector('#overview').textContent = family + ' pulses at ' + level + '× noise · ±' + (tight ? '192' : '384') + ' µs';
  const desc={
    shared: 'Each row uses the same ' + records[0][1] + ' test positions. Positions must qualify on all eight backgrounds.',
    all: 'Each row uses all of its own eligible positions. Denominators differ. The MEArec background uses a smaller panel.',
    external: 'This smaller comparison uses ' + records[0][1] + ' positions that qualify on all nine backgrounds, including the MEArec example.'
  };
  document.querySelector('#subset-note').textContent = desc[subset] + (records[0][1] < 50 ? ' With so few positions, a single hit can move the percentage substantially.' : '');
  const error = reference => [2,3,5,6].reduce((sum,i)=>sum+Math.abs(values[i]-values[reference ? (i<4 ? 1 : 4) : 0]),0)/4;
  document.querySelector('#error').textContent = 'Average gap from the four recordings at this setting · Original ' + error(false).toFixed(1) + ' percentage points · V2 ' + error(true).toFixed(1) + ' points';
}
controls.addEventListener('submit',e=>e.preventDefault());
controls.addEventListener('change',updateComparison);
controls.hidden=false;
window.addEventListener('pageshow',updateComparison);
updateComparison();
