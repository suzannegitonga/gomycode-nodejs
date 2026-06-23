const fs = require('fs');

// 1. Create welcome.txt
fs.writeFileSync('welcome.txt', 'Hello Node\n');

// Create hello.txt (so the read step doesn't crash)
fs.writeFileSync('hello.txt', 'Reading data from hello.txt!\n');

// 2. Read and log hello.txt
const data = fs.readFileSync('hello.txt', 'utf8');
console.log(data);