const http = require('http');
const url = require('url');
const fs = require('fs');

const server = http.createServer((req,res)=>{
    let path="./view/";
    switch(req.url){
        case "/":
           path +="/home.html";
            break;
        case "/about":
           path +="/about.html";
            break;
        case "/contact":
            path +="/contact.html";
        default:
            res.end("Error");  
    }
});

server.listen(4000,()=>{
    console.log("Server is Runnnig..");
    
});