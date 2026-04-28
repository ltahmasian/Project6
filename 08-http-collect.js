// Lesson 8: HTTP Collect
// Collect ALL data chunks from an HTTP GET and print total length + full body
// We accumulate chunks in the 'data' event and act on them in the 'end' event
// This avoids printing partial data before the full response has arrived
// Docs: https://nodejs.org/api/http.html
var http = require('http')
var url = process.argv[2]
var body = ''

http.get(url, function (response) {
  // each 'data' event gives us a chunk -- concatenate them all
  response.on('data', function (chunk) {
    body += chunk
  })
  // 'end' fires once all chunks have been received
  response.on('end', function () {
    console.log(body.length)
    console.log(body)
  })
})
