import Vehicle from "../model/Vehicle.js"

export const createVehicle = (req,res)=>{
    try{
        const {type,brand,model,year,pricePerDay,fuelType,transmission,description} = req.body; 
        const newVehicle =  new Vehicle({
            type,
            brand,
            model,
            year,
            pricePerDay,
            fuelType,
            transmission,
            description 
        });
        await newVehicle.save();
        res.status(201).json({message:"new vehicle created succsessfully"});
    }
    catch(error){
        res.status(500).json({message:"error while creating the new vehicle",error:error}); 
    }
}

export const getAllVehicle =async (req,res) =>{
    try{
        const Vehicles = await Vehicle.find();
        if(Vehicles) return res.status(201).json({Vehicles});
    }
    catch(error){
        res.status(500).json(message:"error while fetching the vehicles");
    }
}

export const getVehicleById = async (req,res)=>{
    try{
        const Vehicle = await findById(req.params.id);
        if(Vehicle) return res.status(201).json({Vehicle});
    }
    catch(error){
        res.status(500).json(message:"error while fetching the vehicles",error:error);
    }
}

export const updateVehiclePrice = async (req,res)=>{
    try{
        const {pricePerDay} = req.body;
        const updatedData = await Vehicle.findByIdAndUpdate(req.params.id,{pricePerDay});
        if(updatedData) return res.status(201).json({message:`updated data : ${updatedData}`});
    }
    catch(error){
        res.status(500).json({message:"error while updating the data",error:error});
    }
}

export const deleteVehicle = async (req,res)=>{
    try{
        const deletedData = await Vehicle.findByIdAndDelete(req.params.id);
        res.status(201).json(message:`deleted data ${deletedData}`);
    }
    catch(error)
    {
         res.status(500).json({message:"error while deleting the data",error:error});
    }
}