// Lesson 4: My First Async I/O
// Read a file asynchronously using a callback
// Unlike readFileSync, readFile doesn't block -- the callback runs when done
// console.log must be inside the callback or it will run before the file is read
// Docs: https://nodejs.org/api/fs.html#fsreadfilepath-options-callback
var fs = require('fs')
var file = process.argv[2]

fs.readFile(file, function (err, contents) {
  var lines = contents.toString().split('\n').length - 1
  console.log(lines)
})
