// Lesson 9: Juggling Async
// Make 3 HTTP GET requests and print results IN ORDER, regardless of which finishes first
// Since async calls can complete in any order, we store results in an array by index
// We use a counter to know when all 3 requests are done before printing
// Docs: https://nodejs.org/api/http.html
var http = require('http')
var results = []
var count = 0

function printResults() {
  for (var i = 0; i < 3; i++) {
    console.log(results[i])
  }
}

function httpGet(index) {
  http.get(process.argv[2 + index], function (response) {
    var body = ''
    response.on('data', function (chunk) {
      body += chunk
    })
    response.on('end', function () {
      // store at the original index to preserve order
      results[index] = body
      count++
      // only print once all 3 requests have completed
      if (count === 3) printResults()
    })
  })
}

for (var i = 0; i < 3; i++) {
  httpGet(i)
}
