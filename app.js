const http = require('http');
http.createServer((req, res) => {
    res.end("Hi from Docker!");
})
.listen(3000);
console.log('Server running on port 3000!');