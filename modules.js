// math/js
export function square(x) {
    return x * x;
}

// apps.js
import { square } from `./maths.js`;

console.log(square(5)); // 25

// Modules let you split your code into separare files and import/export functionality