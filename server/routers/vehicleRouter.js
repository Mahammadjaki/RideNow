import express from "express";
import {createVehicle,getAllVehicle,getVehicleById,deleteVehicle,updateVehiclePrice} from '../controller/vehicleController.js'

const vehicleRouter = express.Router();

vehicleRouter.post('/createVehicle',createVehicle);
vehicleRouter.get('/getAllVehicle',getAllVehicle);
vehicleRouter.get('/getVehicleById',getVehicleById);
vehicleRouter.patch('/updateVehiclePrice',updateVehiclePrice);
vehicleRouter.delete('/deleteVehicle',deleteVehicle);


export default vehicleRouter;