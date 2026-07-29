const http = require('http');
const app = require('./app'); // Fixed: required -> require
const port = process.env.PORT || 3000;

const server = http.createServer(app);

server.listen(port, () => {
    // Fixed: Template literal using backticks ` `
    console.log(`Server is running on port ${port}`);
});