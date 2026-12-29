const fs = require('fs');

console.log('1. script start');

setTimeout(() => console.log('setTimeout (0ms)'), 0);

setImmediate(() => console.log('setImmediate'));

process.nextTick(() => console.log('process.nextTick'));

Promise.resolve().then(() => console.log('promise.then'));

fs.readFile(__filename, () => {
  console.log('\n-- inside readFile callback (I/O phase) --');
  setTimeout(() => console.log('setTimeout inside I/O'), 0);
  setImmediate(() => console.log('setImmediate inside I/O'));
  process.nextTick(() => console.log('nextTick inside I/O'));
});

console.log('2. script end\n');
