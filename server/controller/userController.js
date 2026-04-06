import  User from '../models/User.js'

export  const registerUser =async (req, res)=>{
    try{
        const {email,name,password,phone} = body.req;
        if(email){
            const present = await User.findOne({email});
            if(present)  return res.status().json({message:"user already exsist"});

            const newUser = new User({
                name,
                email,
                password,
                phone
            });
            await newUser.save();
            return res.status(200).json({message:"registration succsessfull"});
        }
    }catch(error){
        res.status(500).json({message:"somthing went wrong"});
    }
}

export const loginUser = async (req,res)=>{
    try{
        const {email,password} = req.body;
        if(email){
            userEmail  = await User.findOne({email});
            if(!userEmail) return res.status(404).json({message:"user  not found"});

            if(userEmail.password === password) return res.status(201).json({message:"logined succsessfuly"});
        }
        res.status(500).json({message:"Enter the email"});
    }catch(error){
        res.status(500).json({message:error});
    }
}