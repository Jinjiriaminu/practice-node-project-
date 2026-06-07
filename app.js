const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.end('<p>This is Our Home Page</p>')
  }
  if (req.url === '/about') {
    res.end('<p>This is Our About page</p>')
  }

  res.end(`
    <h1>Oops</h1>
    <p>We can't seem to find what you are looking for</p>
    <a href="/">Back</a>
    `)
})

server.listen(5000);


const names = require('./name.js');

console.log(names)