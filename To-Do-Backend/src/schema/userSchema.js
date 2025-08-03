const mongoose=require("mongoose");
const Schema = mongoose.Schema;
const validator=require("validator");
const jwt=require("jsonwebtoken");

const userSchema=new mongoose.Schema({
    firstName:{
        type:String,
        required:true,
        min:3,
        max:25
    },
    lastName:{
        type:String,
        required:true,
        min:3,
        max:25
    },
    email:{
        type:String,
        required:true,
        index:true
    },
    password:{
        type:String,
        required:true,
        min:8
    },
    toDo:{
        type:[String],
        index:true,
        validate: (arr) => arr.length <= 10,
    },
    age:{
        type:Number,
        min:5
    },
    gender:{
        type:String
    },
    photoUrl:{
        type:String,
        default:"https://isobarscience.com/wp-content/uploads/2020/09/default-profile-picture1.jpg",
        validate(value){
            if(!validator.isURL(value))
            {
                throw new Error("URL is not correct");
            }
        }
    }
},{timestamps:true});




userSchema.methods.getJWT= async function(){
    const user= this;

    const token= await jwt.sign({_id:user._id},"ToDo@Raj30",{expiresIn:'7d'});

    return token;
}

const User = mongoose.model('User', userSchema);

module.exports=User;