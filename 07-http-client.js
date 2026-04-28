// Lesson 7: HTTP Client
// Perform an HTTP GET request and print the response to the console
// response.on('data') fires each time a chunk of data arrives
// setEncoding('utf8') so we get strings instead of Buffer objects
// Docs: https://nodejs.org/api/http.html#httpgeturl-options-callback
var http = require('http')

http.get(process.argv[2], function (response) {
  response.setEncoding('utf8')
  response.on('data', console.log)
  response.on('error', console.error)
}).on('error', console.error)
