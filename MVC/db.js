const mongoose = require('mongoose');

const connectDB = ()=>{
    mongoose.connect("mongodb://127.0.0.1:27017/Product").then((result) => {
        console.log("Running");
        
    }).catch((err) => {
        console.log(err);
        
    });
}

connectDB();
module.exports = {connectDB};