// Lesson 11: HTTP File Server
// Create an HTTP server that streams a file to the response on every request
// fs.createReadStream() is more efficient than readFile() -- it streams the file
// rather than loading it entirely into memory before sending
// .pipe() connects a readable stream (file) to a writable stream (response)
// Docs: https://nodejs.org/api/fs.html#fscreatereadstreampath-options
//       https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener
var http = require('http')
var fs = require('fs')

var server = http.createServer(function (req, res) {
  res.writeHead(200, { 'content-type': 'text/plain' })
  fs.createReadStream(process.argv[3]).pipe(res)
})

server.listen(Number(process.argv[2]))
