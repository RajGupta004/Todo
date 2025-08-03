import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BaseUrl } from "../utils/components";
import { removeUser } from "../utils/userSlice";
// import { useEffect } from "react";

export const Header=()=>{

    const user=useSelector((store)=>store.user);                                                                                                                                    

    const navigate=useNavigate();
    const dispatch=useDispatch();

//   useEffect(() => {
//   const timer = setTimeout(() => {
//     if (user === null) {
//       navigate("/login");
//     }
//   }, 1000);

//   // Clean up the timer on unmount
//   return () => clearTimeout(timer);
// }, [user, navigate]);

    const handleLogout=async()=>{
        try{
            await axios.get(BaseUrl+"/logout",{withCredentials:true});
            navigate("/login");
            dispatch(removeUser());
        }
        catch(err)
        {
            console.log(err);
        }
    };

    const ProfilePage=()=>{
        try{
            navigate("/profile");
        }
        catch(err)
        {
            console.log(err);
        }
    };

    const HomePage=()=>{
        try{
            navigate("/");
        }
        catch(err)
        {
            console.log(err);
        }
    }

    return(
        <div className="navbar bg-teal-800 shadow-sm fixed top-0 z-5">
            <div className="flex-1">
                <a className="btn btn-ghost text-xl" onClick={HomePage}>TODO 📝</a>
            </div>
            <div className="flex gap-2">
                
                <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
                    <div className="w-10 rounded-full">
                    <img
                        alt="User Image"
                        src={user?.photoUrl?user?.photoUrl:"https://www.shutterstock.com/image-vector/black-white-polka-dot-pattern-600nw-2478449505.jpg" }/>
                    </div>
                </div>
                <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                    <li onClick={ProfilePage}>
                    <a className="justify-between">
                        Profile
                    </a>
                    </li>
                    <li ><a>Settings</a></li>
                    <li onClick={handleLogout}><a>Logout</a></li>
                </ul>
                </div>
            </div>
        </div>
    )
};

export default Header;