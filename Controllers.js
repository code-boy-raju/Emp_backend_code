const {EmployeeModel}=require("./Models")


async function getData(req, res) {
    try {
        const data = await EmployeeModel.find();
        res.status(200).json({message: "Data fetched successfully", data});
    } catch (error) {
        console.error("Error fetching data:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}

async function createData(req, res) {
    try {
        const { name, age, city, salary } = req.body;

        if (!name || !age || !city || !salary) {
            return res.status(400).json({ error: "All fields are required" });
        }

        const newEmployee = await EmployeeModel.create({ name, age, city, salary });
        res.status(201).json({ message: "Employee created successfully", data: newEmployee });
    } catch (error) {
        console.error("Error creating employee:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}


async function updateData(req,res) {

    try {
        const {id}=req.params
        const {name,age,city,salary}=req.body
        const newUpdate=await EmployeeModel.findByIdAndUpdate(id,{name,age,city,salary},{new:true})
            res.status(201).json({ message: "Employee updated successfully", data: newUpdate });
        
    } catch (error) {
               console.error("Error updating employee:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}


async function deleteData(req,res) {

    try {
        const {id}=req.params
        const {name,age,city,salary}=req.body
        const newDelete=await EmployeeModel.findByIdAndDelete(id,{name,age,city,salary},{new:true})
            res.status(201).json({ message: "Employee deleted successfully", data: newDelete });
        
    } catch (error) {
               console.error("Error deleting employee:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}



module.exports={getData,createData,updateData,deleteData}