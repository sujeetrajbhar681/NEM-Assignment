const mongoose = require('mongoose');

const productShema = mongoose.Schema({
    pname :{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    },
    category:{
        type:String,
        enum:["Laptop","Tv"],
        required:true
    },
    quantity:{
       type:Number,
        min:1,
        required:true
    }
},
{
    timestamps:true
}
);

const productModel = mongoose.model("prodcut",productShema)
module.exports  = {productModel};