const http = require('http');
//const data = require('./script1.js');
const hostname = '0.0.0.0';
const port = process.env.PORT || 3000;
const fs = require('fs');
const path = require('path');
/*
let file;
fs.readFile('index.html', (err, data) => {
    console.log(data);
   // console.log(data.toString());
    file = data.toString();   
})
 console.log(file);
 */
let grandBalance = [
    {fiftyK: 0},
    {twentyK: 0},
    {tenK: 0},
    {fiveK: 0},
    {twoK: 0},
    {oneK: 0}
];

let balance = 0;

const server = http.createServer(function (req, res) {

    res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.statusCode = 204;
        res.end();
        return;
        
    }
    //1
        if (req.url === '/get-array' && req.method === 'GET'){
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance));
           // console.log('Sent'); 
            return;
        }
        
        else if (req.url === '/deposit-50k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[0].fiftyK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[0].fiftyK));
            console.log(grandBalance);
            
        })
        return;
    }
        else if (req.url === '/deposit-20k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[1].twentyK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[1].twentyK));
            console.log(grandBalance);
            
        })
       return; 
    }
        else if (req.url === '/deposit-10k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[2].tenK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[2].tenK));
            console.log(grandBalance);
            
        })
       return; 
    }
        else if (req.url === '/deposit-5k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[3].fiveK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[3].fiveK));
            console.log(grandBalance);
            
        })
       return; 
    }
        else if (req.url === '/deposit-2k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[4].twoK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[4].twoK));
            console.log(grandBalance);
            
        })
        return;
    }
        else if (req.url === '/deposit-1k' && req.method === 'POST'){
        let body = '';
        req.on('data', chunk => { body += chunk});
        req.on('end', () => {
            const parseData = JSON.parse(body);
            
            grandBalance[5].oneK += Number(parseData);
            //storage.push(parseData);

            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(grandBalance[5].oneK));
            console.log(grandBalance);
            
        })
        return;
    }
            let filePath;
       // let filePath = path.join(_dirname, req.url === '/' ? 'index.html' : req.url);
        if (req.url === '/') {
            filePath = path.join(__dirname, 'index.html');
        } else {
            filePath = path.join(__dirname, req.url)
        }

                let ext = path.extname(filePath);
                    let contentType = 'text/html';
                    if (ext === '.css') contentType = 'text/css';
                    if (ext === '.js') contentType = 'application/javascript';

            fs.readFile(filePath, function (err, data) {
                if (err) {
                    res.writeHead(404);
                    res.end('File not found');
                } else {
                    res.writeHead(200, {'Content-Type': contentType});
                    res.end(data);
                }
            })
            /*
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/html');
        // We hang up the phone line by sending some HTML back!
        res.end('<h1>Welcome to my Node Server!</h1><p>Send a POST request to /save-data to store data.</p>'); 
        */
    
});
server.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}/`);
});
