const mangoose=require("mongoose");
require("dotenv").config()

async function ConnectDB(){
    try {
        await mangoose.connect(process.env.connectionString,{dbName:process.env.DBname});
        console.log(`${process.env.DBname} database connected`);
    } catch (error) {
        console.log(error);
    }
}
module.exports={ConnectDB}