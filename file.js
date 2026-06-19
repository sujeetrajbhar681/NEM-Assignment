const { error } = require('console');
const fs = require('fs');

const data = "hello,Node js!";

fs.writeFile("./text.txt",data,(error)=>{
    if(error){
        console.log(error);
        
    }else{
        console.log("file write");
        
    }
});

fs.readFile("./text.txt",(error,data)=>{
    if(error){
        console.log(error);
        
    }else{
        console.log(data.toString());
        
    }
});

fs.appendFile("./text.txt","Message",(error)=>{
    if(error){
        console.log(error);
        
    }else{
        console.log("Data Appended..");
        
    }
});

fs.unlink("./text.txt",(err)=>{
    if(error){
        console.log(error);
        
    }else{
        console.log("file deleted..");
        
    }
});