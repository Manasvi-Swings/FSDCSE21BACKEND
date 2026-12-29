const EventEmitter = require('events');
const readline = require('readline');

class MyEmitter extends EventEmitter {}

const emitter = new MyEmitter();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

emitter.on('greet', (name) => {
  console.log(`Hello ${name}, welcome to Node.js events!`);
});

emitter.on('exit', () => {
  console.log('Exit event fired. Bye!');
  rl.close();
});

console.log('Type "greet <name>" or "exit"');
rl.prompt();

rl.on('line', (line) => {
  const [command, ...words] = line.trim().split(' ');

  if (command === 'greet') {
    emitter.emit('greet', words.join(' ') || 'Guest');
  } else if (command === 'exit') {
    emitter.emit('exit');
    return;
  } else {
    console.log('Unknown command');
  }

  rl.prompt();
});
