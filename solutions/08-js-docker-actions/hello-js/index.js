// Location: .github/actions/hello-js/index.js
const fs = require('fs');

// Inputs arrive as environment variables: INPUT_<NAME> (upper-cased, spaces -> underscores).
// This is what @actions/core's getInput('who') does for you.
const who = (process.env.INPUT_WHO || 'World').trim();

const greeting = `Hello, ${who}!`;
console.log(greeting);

// Workflow command -> shows as an annotation on the run summary
console.log(`::notice title=Greeting::${greeting}`);

// Outputs are written as name=value lines to the file at $GITHUB_OUTPUT
// (this is what @actions/core's setOutput does)
fs.appendFileSync(process.env.GITHUB_OUTPUT, `greeting=${greeting}\n`);
