// Today will learn: How to handle "Routing" in "node.js":

// Import http module to create our server:
const http = require('http');

// create server using http:
const server = http.createServer((req,res)=>{

    // handle routing based response
    if(req.url === '/'){
        res.end("Coder Army Home Page");
    }
    else if(req.url == '/about'){
        res.end("Coder Army About Page");
    }
    else if(req.url == '/contact'){
        res.end("Coder Army Contact Page");
    }
    else{
        res.end("Invalid Path: Page not found");
    }

    //// Normal response (Day 01 learned)
    //res.end("Hello Coder Army Student Mohammad Umar");
})

// Listen at a port no.:
server.listen(4000, ()=>{
    console.log("Listening at port no 4000")
})