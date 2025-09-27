const Express = require("express");
const {ConnectDB}=require("./ConnectDB.js")
require("dotenv").config()
const empRoute=require("./Routers.js")
const app=Express()


app.use(Express.json())
app.use(Express.urlencoded(true))

app.use("/",empRoute)

app.use("/data",empRoute)

app.use("/data",empRoute)

app.use("/data",empRoute)

app.use("/data",empRoute)




app.listen(process.env.port,()=>{
    console.log(`server is running on port ${process.env.port}`); 
    ConnectDB()
})