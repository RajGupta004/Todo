const express=require("express");
const profileRouter=express.Router();
const valid=require("../middlewares/valid");
const Validate=require("../middlewares/validate");
const validator=require("validator");
const User=require("../schema/userSchema");
const bcrypt=require("bcrypt");


profileRouter.get("/profile",valid,async(req,res)=>{

    try{
        
        const user=req.user;

        console.log(user);

        res.send(user);

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});


profileRouter.post("/profile/edit",valid,async(req,res)=>{
    try{
        const{firstName,lastName,photoUrl,age,gender,password}=req.body;

        const user=req.user;

        console.log(user);
        
        const updated=await User.findByIdAndUpdate(user._id,{
            firstName:firstName,
            lastName:lastName,
            photoUrl:photoUrl,
            age:age,
            gender:gender,
            password:password
        },{
            runValidators:true
        });

        res.send(updated);

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});

module.exports=profileRouter;