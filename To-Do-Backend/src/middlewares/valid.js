const jwt=require("jsonwebtoken");
const {secretCode}=require("../schema/Utils/constants");
const User = require("../schema/userSchema");

const valid=async(req,res,next)=>{
    try{

        const token=req.cookies.token;

        const verify=await jwt.verify(token,secretCode);

        if(!verify)
        {
            res.status(400).send("please login first");
        }

        const user=await User.findOne({_id:verify._id});

        if(!user)
        {
            res.status(400).send("No such user present");
        }

        req.user=user;

        next();
    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
}

module.exports=valid;