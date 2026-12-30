// app.js
import greet from './greet.js';
import { add, multiply } from './math.js';
import { getUserInfo } from './user.js';

// Using imported functions
console.log(greet('Alex'));
console.log('Addition:', add(5, 3));
console.log('Multiplication:', multiply(4, 2));
console.log(getUserInfo('Alex'));

// Show output on webpage
document.getElementById('output').innerHTML = `
  <p>${greet('Alex')}</p>
  <p>Addition: ${add(5, 3)}</p>
  <p>Multiplication: ${multiply(4, 2)}</p>
  <p>${getUserInfo('Alex')}</p>
`;
