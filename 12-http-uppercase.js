// Lesson 12: HTTP Uppercase
// Create an HTTP server that accepts POST requests and returns the body uppercased
// through2-map lets us transform a stream chunk by chunk
// We pipe: request -> map(toUpperCase) -> response
// Docs: https://nodejs.org/api/http.html
// Source: https://github.com/rvagg/through2
var http = require('http')
var map = require('through2-map')

var server = http.createServer(function (req, res) {
  // reject anything that isn't a POST request
  if (req.method != 'POST') return res.end('send me a POST\n')

  req.pipe(map(function (chunk) {
    return chunk.toString().toUpperCase()
  })).pipe(res)
})

server.listen(Number(process.argv[2]))
