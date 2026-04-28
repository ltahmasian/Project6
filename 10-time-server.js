// Lesson 10: Time Server
// Create a TCP server that writes the current date/time to the socket on connection
// net.createServer() is the TCP equivalent of http.createServer()
// socket.end() writes data and closes the connection
// Docs: https://nodejs.org/api/net.html#netcreateserveroptions-connectionlistener
var net = require('net')

// pad single digit numbers with a leading zero e.g. 7 -> "07"
function zeroFill(i) {
  return (i < 10 ? '0' : '') + i
}

function now() {
  var d = new Date()
  return d.getFullYear() + '-'
    + zeroFill(d.getMonth() + 1) + '-'
    + zeroFill(d.getDate()) + ' '
    + zeroFill(d.getHours()) + ':'
    + zeroFill(d.getMinutes())
}

var server = net.createServer(function (socket) {
  socket.end(now() + '\n')
})

server.listen(Number(process.argv[2]))
