// Lesson 3: My First I/O
// Synchronously read a file and print the number of newlines
// fs.readFileSync blocks execution until the file is fully read
// Docs: https://nodejs.org/api/fs.html#fsreadfilesyncpath-options
var fs = require('fs')

var contents = fs.readFileSync(process.argv[2])
// split on newline and subtract 1 since last line has no trailing newline
var lines = contents.toString().split('\n').length - 1
console.log(lines)
