// Lesson 5: Filtered LS
// List files in a directory filtered by extension, using async I/O
// The path module gives us path.extname() to extract file extensions
// The extension from learnyounode does NOT include the dot, so we add it
// Docs: https://nodejs.org/api/fs.html#fsreaddirpath-options-callback
//       https://nodejs.org/api/path.html#pathextnamepath
var fs = require('fs')
var path = require('path')

var folder = process.argv[2]
var ext = '.' + process.argv[3]

fs.readdir(folder, function (err, files) {
  if (err) return console.error(err)
  files.forEach(function (file) {
    if (path.extname(file) === ext) {
      console.log(file)
    }
  })
})
