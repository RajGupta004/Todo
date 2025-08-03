import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { BaseUrl } from "../utils/components";
import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Body=()=>{

    const dispatch=useDispatch();
    const navigate=useNavigate();

    const fetchUser=async()=>{
        try{
            const res=await axios.get(BaseUrl+"/profile",{withCredentials:true});
            if(res)
            {
                dispatch(addUser(res.data));
            }
    }
    catch(err)
    {
        console.log("raj gupta body ")
        navigate("/login")
    }
        }
    useEffect(()=>{
        fetchUser()
    },[]);




    return(
        <>
            <Header/>
                <Outlet/>
            <Footer/>
        </>
    )
};

export default Body;