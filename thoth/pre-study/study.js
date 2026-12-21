const photo = document.querySelector('#product');
const buttons = document.querySelectorAll('[data-photo]');
const descriptions = [
  photo.alt,
  'Rear vents and USB-C port on the everyday model',
  'Expanded rear housing with the dual TPU board installed',
  'Separated cover, accelerator, carrier and Flipper body'
];
buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    photo.src = button.dataset.photo + '.png';
    photo.alt = descriptions[index];
    photo.classList.toggle('exploded', index === 3);
    document.querySelector('#view-label').textContent =
      index < 2 ? 'A / 40.46 MM' : index === 2 ? 'B / 49.16 MM' : 'B / EXPLODED';
    document.querySelector('#viewno').textContent = '0' + (index + 1) + ' / 04';
  });
});

// Elecrow workbook, rows 4, 5 and 7. Costs per finished kit in USD.
const costs = {
  20: [25.449, 44.44, 26.3],
  50: [14.061, 43.5402, 26.3],
  100: [9.966, 42.831657, 26.3],
  1500: [5.136893333333333, 41.1608516, 26.3]
};
const quantity = document.querySelector('#quantity');
const euro = new Intl.NumberFormat('en-IE', {style:'currency', currency:'EUR'});
function updateBreakdown(){
  const parts = costs[quantity.value];
  const total = parts.reduce((sum, part) => sum + part);
  const stack = document.querySelector('.stack');
  stack.style.gridTemplateColumns = parts.map(n => n + 'fr').join(' ');
  document.querySelectorAll('.breakdown strong').forEach((label, i) => {
    label.textContent = euro.format(parts[i] / 1.0704);
  });
  document.querySelector('#example').textContent =
    'At ' + quantity.selectedOptions[0].textContent + ', parts and finishing account for ' +
    Math.round(100 * (parts[1] + parts[2]) / total) + '% of the ' + euro.format(total / 1.0704) + ' unit cost.';
}
quantity.addEventListener('change', updateBreakdown);
updateBreakdown();
