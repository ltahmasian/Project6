// Lesson 13: HTTP JSON API Server
// Create an HTTP server with two JSON API endpoints:
//   GET /api/parsetime?iso=<time>  -> { hour, minute, second }
//   GET /api/unixtime?iso=<time>   -> { unixtime }
// url.parse() breaks the request URL into parts including pathname and query
// JSON.stringify() converts our result object to a JSON string for the response
// Docs: https://nodejs.org/api/url.html#urlparseurlstring-parsequerystring-slashesdenotehost
//       https://nodejs.org/api/http.html
var http = require('http')
var url = require('url')

// returns hour, minute, second from a Date object
function parsetime(time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds()
  }
}

// returns unix epoch milliseconds from a Date object
function unixtime(time) {
  return { unixtime: time.getTime() }
}

var server = http.createServer(function (req, res) {
  var parsedUrl = url.parse(req.url, true)
  var time = new Date(parsedUrl.query.iso)
  var result

  if (/^\/api\/parsetime/.test(req.url))
    result = parsetime(time)
  else if (/^\/api\/unixtime/.test(req.url))
    result = unixtime(time)

  if (result) {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify(result))
  } else {
    res.writeHead(404)
    res.end()
  }
})

server.listen(Number(process.argv[2]))
