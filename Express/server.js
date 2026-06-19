const express = require('express');
const url = require('url');
const http = require('http');

const app = express();

const server = http.createServer((req, res)=>{
    switch(req.url){
        case "/":
            res.end("Home");
            break;
        case "/about":
            res.end("about");
            break;
        case "/contact":
            res.end("contact");
            break;
        default:
            res.end("err");
    }
}) 

app.listen(4000,()=>{
    console.log("Express Server is Running");
});