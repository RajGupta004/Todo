import axios from "axios";
import { BaseUrl } from "../utils/components";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import toast from "react-hot-toast";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const Signup=()=>{

    const [fName,setfName]=useState("");
    const [lName,setlName]=useState("");
    const [url,setURL]= useState("");
    const [userAge,setAge]=useState("");
    const [userGender,setGender]=useState("");
    const [pass,setPass]=useState("");
    const [email,setEmail]=useState("");

    const navigate=useNavigate();
    const dispatch=useDispatch();

    const UpdateProfile=async()=>{
        try{
            const genders=["Male","Female","male","female"];

            if(fName.length<2)
            {
                toast.error("First name length too short");
            }
            else if(lName.length<3)
            {
                toast.error("Last name length too short");
            }
            else if(parseInt(userAge)<5)
            {
                toast.error("User age is less then veerified")
            }
            else if(!genders.includes(userGender))
            {
                toast.error("Gender not allowed");
            }
           else if(!emailRegex.test(email))
          {
            toast.error("Email format not valid");
          }
          else if(pass.length<8)
          {
            toast.error("Pass length too short");
          }
          else{
            const res=await axios.post(BaseUrl+"/signup",{
                firstName:fName, lastName:lName, photoUrl:url, age:userAge, gender:userGender,password:pass, email:email
            },{
                withCredentials:true
            });

            dispatch(addUser(res.data));

            navigate("/");
        }
        }
        catch(err)
        {
            console.log(err);
        }
    };

    const Login=()=>{
        try{
            navigate("/login");
        }
        catch(err)
        {
            console.log(err);
        }
    }

    return(
            <div className="card w-96 bg-base-300 card-md shadow-sm my-30 mx-auto">
                <div className="card-body">
                    <h2 className="card-title m-auto">Update Profile</h2>
                    
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter first name</legend>
                        <input type="text" value={fName} onChange={(e)=>setfName(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter last name</legend>
                        <input type="text" value={lName} onChange={(e)=>setlName(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter password</legend>
                        <input type="password" value={pass} autoComplete="new-password"
                        onChange={(e)=>setPass(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter email id</legend>
                        <input type="text" value={email} onChange={(e)=>setEmail(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter age </legend>
                        <input type="text" value={userAge} onChange={(e)=>setAge(e.target.value)}
                        className="input"  placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter photo Url </legend>
                        <input type="text" value={url} onChange={(e)=>setURL(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Enter gender</legend>
                        <input type="text" value={userGender} onChange={(e)=>setGender(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <div className="justify-evenly card-actions">
                    <button className="btn btn-primary" onClick={UpdateProfile}>SignUp</button>
                    <button className="btn btn-primary" onClick={Login}>Login</button>
                    </div>
                </div>
            </div>
    )
};
  
  export default Signup;