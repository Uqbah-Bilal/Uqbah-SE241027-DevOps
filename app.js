const http = require('http');
http.createServer((req, res) => {
    res.end("Hi from Docker!");
})
.listen(3000);
console.log('Uqbah here. Made some changes to the code.');