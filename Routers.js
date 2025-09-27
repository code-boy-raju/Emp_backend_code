const express=require("express");
const router = express.Router();
const {getData,createData,updateData,deleteData}=require("./Controllers.js")

router.get("/",(req,res)=>{
    res.send("Welcome to Employee API")
})


router.get("/allemployees",getData)
router.post("/postemployee",createData)
router.put("/updateemployee/:id",updateData)
router.delete("/deleteemployee/:id",deleteData)




module.exports=router