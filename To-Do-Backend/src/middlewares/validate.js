const validator=require("validator");
const User=require("../schema/userSchema");

const Validate=async(req,res,next)=>{
    try{

        const {email}=req.body;
        if(!validator.isEmail(email))
        {
            res.status(400).send("Email is not valid");
        }

        const isAvail=await User.find({email:email});

        if(isAvail&&isAvail.length!=0)
        {
            res.status(400).send("More then one user can't have same email id");
        }

        next();

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
};

module.exports=Validate;