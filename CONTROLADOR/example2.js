'use strict'
console.log(Date.now().toString() + ': mainline: BEGIN', 1200);
setTimeout(() => {
    console.log(Date.now().toString() + ':event loop (callback): Asynchronous processing complete.');
}, 1200);
console.log(Date.now().toString() + ':mainline: END', 1200);