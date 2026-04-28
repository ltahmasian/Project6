// Lesson 6: Make it Modular - module file
// We export a single function that takes a dir, filter string, and callback
// This follows the Node module contract: one export, callback(err, data)
// Docs: https://nodejs.org/api/modules.html#moduleexports
//       https://nodejs.org/api/path.html#pathextnamepath
var fs = require('fs')
var path = require('path')

module.exports = function (dir, filterStr, callback) {
  fs.readdir(dir, function (err, list) {
    if (err) return callback(err)

    list = list.filter(function (file) {
      return path.extname(file) === '.' + filterStr
    })

    callback(null, list)
  })
}
