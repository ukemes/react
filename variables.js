var x = 15; // can be re-declared
let y = 25; // block-scoped
const z = 35; // constant

y = 25; // allowed
// z = 40; TypeError

/* var > function-scoped(older)
   let > block-scoped
   const > block scoped but cannot be reassigned
*/