// Copy to .github/actions/hello-js/index.js
const fs = require('fs');

// TODO 1: Read the "who" input. The runner passes each input as an environment variable
//         named INPUT_<NAME> (upper-cased, spaces replaced with underscores).
const who = 'TODO';

const greeting = `Hello, ${who}!`;
console.log(greeting);

// TODO 2: Print a workflow command that shows the greeting as a notice annotation.

// TODO 3: Write greeting=<text> to the file whose path is in the GITHUB_OUTPUT env var.
