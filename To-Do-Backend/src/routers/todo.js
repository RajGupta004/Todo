const express=require("express");
const todoRouter=express.Router();
const valid=require("../middlewares/valid");
const Validate=require("../middlewares/validate");
const validator=require("validator");
const User=require("../schema/userSchema");
const bcrypt=require("bcrypt");
const cors=require('cors');

todoRouter.get("/todo",valid,async(req,res)=>{
    try{

        const user=req.user;

        res.send(user.todo);

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});

todoRouter.post("/todo/add",valid,async(req,res)=>{
    try{
        const {value}=req.body;
        const user=req.user;
        const id=user._id;
        const re=await User.findByIdAndUpdate(id,{ $push: { toDo: value.trim() } });


        res.send("Update succesful");

    }
    catch(err)
    {
        res.status(400).send(err.message);
    }
});

todoRouter.delete("/todo/delete", valid, async (req, res) => {
    try {
        const { value } = req.body; // value is the string to delete
        const user = req.user;

        await User.findByIdAndUpdate(user._id, {
            $pull: { toDo: value.trim() }
        });

        res.send("Todo item deleted");
    } catch (err) {
        res.status(400).send(err.message);
    }
});

module.exports=todoRouter;