import formatCurrency from '../../scripts/utils/money.js'

console.log('Test Suite: formatCurrency');
console.log('converts cents to dollars');
if (formatCurrency(2095) === '20.95') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('works with 0');
if (formatCurrency(0) === '0.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('rounds up');
if (formatCurrency(2000.5) === '20.01') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('rounds down');
if (formatCurrency(2000.4) === '20.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}

console.log('works with negatives');
if (formatCurrency(-200) === '-2.00') {
  console.log('Passed');
} else {
  console.log('Failed');
}