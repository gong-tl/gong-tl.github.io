const all = [...document.querySelectorAll('.papers article')];
const years = document.querySelector('.years');
const search = document.querySelector('.tools input');
const more = document.querySelector('.more');
let year = '', expanded = false;
const limit = 6;
for (const item of all) {
  item.dataset.year = item.querySelector('.venue').textContent.match(/\b(?:19|20)\d{2}\b/)?.[0] || '';
}
for (const y of [...new Set(all.map(x=>x.dataset.year))].filter(Boolean).sort().reverse()) {
  const btn = document.createElement('button');
  btn.dataset.year = btn.textContent = y;
  years.append(btn);
}
function filter() {
  const words = search.value.toLowerCase().trim().split(/\s+/);
  let count = 0;
  const limited = !year && !words[0];
  for (const item of all) {
    const match = (!year || year === item.dataset.year) && words.every(w=>item.textContent.toLowerCase().includes(w));
    if (match) count++;
    item.hidden = !match || (limited && !expanded && count > limit);
  }
  for (const b of years.children) b.setAttribute('aria-pressed', String(year === b.dataset.year));
  more.hidden = !limited || count <= limit;
  more.textContent = expanded ? 'Show fewer' : 'Show all ' + count + ' publications';
  document.querySelector('#result').textContent = !count ? 'No matches. Try a different year or search term.' :
    (limited && !expanded && count > limit ? 'Showing '+limit+' of '+ count : count) + (count === 1 ? ' publication' : ' publications');
}
years.onclick = e => { if(e.target.matches('button')) { year=e.target.dataset.year; expanded=false; filter(); } };
search.oninput = filter;
more.onclick = () => { expanded=!expanded; filter(); if (!expanded) document.querySelector('#publications').scrollIntoView(); };
filter();
document.querySelector('.tools').hidden = false;
