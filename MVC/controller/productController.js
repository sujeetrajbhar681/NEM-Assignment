const express = require('express');
const productModel = require("../model/product_model");

connectDB;

async function insert(){
    try {
        const data = await studenttModel.insertOne({
            pname:"Tv",
            price:20,
            category:"Electronic",
            quantity:1
        });
        console.log("Data Inserted..");
        
    } catch (error) {
        console.log(error);
        
    }
}
insert();

async function display(){
   try {
    const data = await productModel.find();
    console.log(data);
    
   } catch (error) {
    console.log(error);
    
   }
}
display();

async function update(){
    try {
        await productModel.updateOne({pname:"xyy"},{$set:{category:"Laptop"} }
        );
        
    } catch (error) {
        console.log(error);
        
    }
}
update();

async function Delete(){
    try {
        await productModel.deleteOne({
            pname:"xyz"
        });
    } catch (error) {
        console.log(error);
        
    }
}
Delete();

module.exports = {display,insert,update,Delete};