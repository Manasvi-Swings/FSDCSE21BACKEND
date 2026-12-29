const EventEmitter = require('events');

// works like a DOM element - it has a parent, so events can bubble up
class Element extends EventEmitter {
  constructor(name, parent = null) {
    super();
    this.name = name;
    this.parent = parent;
  }

  addEventListener(type, handler) {
    this.on(type, handler);
  }

  removeEventListener(type, handler) {
    this.off(type, handler);
  }

  dispatchEvent(type) {
    const event = {
      type,
      target: this,
      stopped: false,
      stopPropagation() {
        this.stopped = true;
      }
    };

    let current = this;
    while (current && !event.stopped) {
      event.currentTarget = current;
      current.emit(type, event);
      current = current.parent;
    }
  }
}

const body = new Element('body');
const div = new Element('div', body);
const button = new Element('button', div);

function onButtonClick(e) {
  console.log(`button clicked (target: ${e.target.name})`);
}

button.addEventListener('click', onButtonClick);
div.addEventListener('click', (e) => console.log(`div got click from ${e.target.name}`));
body.addEventListener('click', (e) => console.log(`body got click from ${e.target.name}`));

console.log('--- click 1: event bubbles from button to div to body ---');
button.dispatchEvent('click');

console.log('\n--- click 2: div stops propagation ---');
div.once('click', (e) => {
  console.log('div called stopPropagation()');
  e.stopPropagation();
});
button.dispatchEvent('click');

console.log('\n--- click 3: button listener removed ---');
button.removeEventListener('click', onButtonClick);
button.dispatchEvent('click');

console.log('\n--- mouseover on div ---');
div.addEventListener('mouseover', () => console.log('mouse is over the div'));
div.dispatchEvent('mouseover');
