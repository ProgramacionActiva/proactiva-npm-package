#!/usr/bin/env node
const string = "curso de javascript en programacion activa";
let n = 0;
[...string].forEach(c => (n += c.charCodeAt(0)));
console.log(n);
