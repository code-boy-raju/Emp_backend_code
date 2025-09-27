const mangoose=require("mongoose");

const employeeSchema=new mangoose.Schema({

    name:{type:String,required:true},
    age:{type:Number,required:true},
    city:{type:String,required:true},
    salary:{type:Number,required:true}
},{
    timestamps:true
})

const EmployeeModel=mangoose.model("employees",employeeSchema)

module.exports={EmployeeModel}
