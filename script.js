// Campaign experience
const filters = document.querySelectorAll('.switch button');
filters.forEach(button => {
  button.addEventListener('click', () => {
    filters.forEach(item => {
      item.setAttribute('aria-pressed', item === button);
      document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
    });
  });
});

// Original reports
const viewer = document.querySelector('dialog');
const [closeButton, zoomButton] = viewer.querySelectorAll('button');
const report = viewer.querySelector('img');
function setZoom(zoomed) {
  report.style.width = zoomed ? 'max(190%, 1100px)' : '100%';
  zoomButton.textContent = zoomed ? 'Fit' : 'Zoom +';
  report.parentElement.scrollTo(0, 0);
}
document.querySelectorAll('article button').forEach(button => {
  button.onclick = () => {
    const source = button.querySelector('img');
    report.src = source.src;
    report.alt = source.alt;
    viewer.showModal();
    setZoom(false);
  };
});
closeButton.onclick = () => viewer.close();
zoomButton.onclick = () => setZoom(zoomButton.textContent === 'Zoom +');

// Two rows from the December report
const rows = [
  { spend: 5093.14, purchases: 34, roas: 11.76 },
  { spend: 121891.79, purchases: 441, roas: 5.77 }
];
const metrics = document.querySelectorAll('#analysis button');
const bars = document.getElementById('bars');
function compare(index) {
  metrics.forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  const values = rows.map(row => [row.roas, row.purchases, row.spend / row.purchases][index]);
  bars.innerHTML = rows.map((row, i) => {
    const value = values[i];
    const label = [value + '×', value + ' purchases', 'EGP ' + value.toFixed(2)][index];
    const spend = Math.round(row.spend).toLocaleString('en-US');
    const width = 100 * value / Math.max(...values);
    return `<div class="row">EGP ${spend} spent <b>${label}</b></div><i style="width:${width}%"></i>`;
  }).join('');
}
metrics.forEach((button, i) => button.onclick = () => compare(i));
compare(0);
