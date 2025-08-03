const express=require("express");
const Validate=require("../middlewares/validate");
const validator=require("validator");
const User=require("../schema/userSchema");
const bcrypt=require("bcrypt");

const authRouter=express.Router();

authRouter.post("/login",async(req,res)=>{
    try{

        const {email,password}=req.body;

        if(!validator.isEmail(email))
        {
            res.status(400).send("Email is not correct");
        }

        const user=await User.findOne({email:email});

        const isPass=await bcrypt.compare(password,user.password);

        if(!isPass)
        {
            res.status(400).send("Invalid Credentials");
        }

        var token=await user.getJWT();

        res.cookie("token",token);

        res.send(user);

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});


authRouter.post("/signup",Validate,async(req,res)=>{
    try{

        let {firstName,lastName,age,todo,email,password,gender,photoUrl}=req.body;

        password=await bcrypt.hash(password,10);

        const user=new User({
            firstName,lastName,age,todo,email,password,gender,photoUrl
        });

        await user.save();

        var token=await user.getJWT();

        res.cookie("token",token);

        res.send(user);
    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});

authRouter.get("/logout",(req,res)=>{
    try{

        res.clearCookie("token");
        res.clearCookie("admintoken");
        res.send("Logged out successfully!");

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});


module.exports=authRouter;