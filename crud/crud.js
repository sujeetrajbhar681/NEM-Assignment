const mongoose = require('mongoose');
const {connectDB} = require("./db");
const { type } = require('node:os');

connectDB;

const studentSchema=mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    rollno:{
        type:Number,
        require:true
    },
    email:{
       type:Number,
       require:true
    },
    course:{
       type:String,
       require:true
    },
})

const productModel = mongoose.model("student",studentSchema);

async function insert(){
    try {
        const data = await studenttModel.insertOne({
            name:"xyz",
            rollno:20,
            email:"xyz@gmail.com",
            course:""
        });
        console.log("Data Inserted..");
        
    } catch (error) {
        console.log(error);
        
    }
}
insert();

async function display(){
   try {
    const data = await studentModel.find();
    console.log(data);
    
   } catch (error) {
    console.log(error);
    
   }
}
display();

async function update(){
    try {
        await studentModel.updateOne({name:"xyy"},{$set:{course:"EJ"} }
        );
        
    } catch (error) {
        console.log(error);
        
    }
}
update();

async function Delete(){
    try {
        await productModel.deleteOne({
            name:"xyz"
        });
    } catch (error) {
        console.log(error);
        
    }
}
Delete();