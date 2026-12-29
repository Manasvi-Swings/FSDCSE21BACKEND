# Experiment 1 - Events and Event Loop

1. Custom EventEmitter that triggers "greet" or "exit" - `greet-exit.js`
2. DOM-like event handling using events - `dom-events.js`
3. Event loop using setTimeout, setImmediate and process.nextTick - `event-loop.js`

## Run

```
node greet-exit.js
node dom-events.js
node event-loop.js
```

In greet-exit.js type `greet <name>` to fire the greet event and `exit` to fire the exit event.

## Output of event-loop.js

```
1. script start
2. script end

process.nextTick
promise.then
setTimeout (0ms)
setImmediate

-- inside readFile callback (I/O phase) --
nextTick inside I/O
setImmediate inside I/O
setTimeout inside I/O
```

- process.nextTick runs first, right after the current code finishes (even before promises).
- In the main script the order of setTimeout and setImmediate can change from run to run.
- Inside an I/O callback setImmediate always runs before setTimeout, because the check phase comes right after the poll phase.
