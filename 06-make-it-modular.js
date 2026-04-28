// Lesson 6: Make it Modular - main file
// We require our custom module using a relative path with ./
// The module handles filtering, we just print the results here
// Docs: https://nodejs.org/api/modules.html
var filterFn = require('./06-filter-module.js')
var dir = process.argv[2]
var filterStr = process.argv[3]

filterFn(dir, filterStr, function (err, list) {
  if (err) return console.error('There was an error:', err)
  list.forEach(function (file) {
    console.log(file)
  })
})
