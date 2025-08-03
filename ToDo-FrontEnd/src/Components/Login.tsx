import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import {BaseUrl} from "../utils/components";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import toast from "react-hot-toast";
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


const Login = () => {

    const navigate=useNavigate();

    const [email,setEmail]=useState("@gmail.com");
    const [pass,setPass]=useState("");
    const dispatch=useDispatch();

    const handleSignUp=()=>{
        navigate("/signup");
    };

    const handleLogin=async()=>{
        try{

          if(!emailRegex.test(email))
          {
            toast.error("Email format not valid");
          }
          else if(pass.length<8)
          {
            toast.error("Pass length too short");
          }
          else{
            
            const res = await axios.post(BaseUrl+"/login", {
            email: email,
            password: pass
          }, {
            withCredentials: true,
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

    return (
      <div className="min-h-screen flex flex-col pt-[64px] pb-[80px] bg-gray-700">

        <div className="flex-grow flex justify-center items-center">
          <div className="card bg-teal-800 w-96 shadow-xl text-white">
            <div className="card-body">
              <h2 className="card-title m-auto text-2xl b text-slate-900">Login</h2>
              
                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-base">Enter your email</legend>
                    <input type="text" className="input" 
                    value={email} onChange={(e)=>setEmail(e.target.value)}
                    placeholder="Type here" />
                </fieldset>

                <fieldset className="fieldset">
                    <legend className="fieldset-legend text-base">Enter your password</legend>
                    <input type="password" className="input"
                    value={pass} onChange={(e)=>setPass(e.target.value)}
                     placeholder="Type here" />
                </fieldset>

                <div className="card-actions flex justify-around py-5">
                    <button className="btn btn-primary " onClick={handleLogin}>Login</button>
                    <button className="btn btn-primary" onClick={handleSignUp}>Signup</button>
                </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default Login;
  