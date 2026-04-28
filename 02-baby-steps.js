// Lesson 2: Baby Steps
// Sum all numbers passed as command line arguments
// process.argv is an array: [node, script, arg1, arg2, ...]
// We start at index 2 to skip the node and script path entries
// Docs: https://nodejs.org/api/process.html#processargv
var result = 0

for (var i = 2; i < process.argv.length; i++) {
  result += Number(process.argv[i])
}

console.log(result)
