import axios from "axios";
import { BaseUrl } from "../utils/components";
import { useState,useEffect } from "react";
import {useSelector } from "react-redux";



const EditProfile=()=>{
    
    const user=useSelector((store)=>store.user);

    const [fName, setfName] = useState("");
    const [lName, setlName] = useState("");
    const [url, setURL] = useState("");
    const [userAge, setAge] = useState("");
    const [userGender, setGender] = useState("");

    const [state,setState]= useState(false);

    useEffect(() => {
        if (user) {
            setfName(user.firstName);
            setlName(user.lastName);
            setURL(user.photoUrl);
            setAge(user.age);
            setGender(user.gender);
        }
    }, [user]);


    const UpdateProfile=async()=>{
        try{
            await axios.post(BaseUrl+"/profile/edit",{
                firstName:fName, lastName:lName, photoUrl:url, age:userAge, gender:userGender
            },{
                withCredentials:true
            });


            setState(true);

            setTimeout(()=>setState(false),3000);
        }
        catch(err)
        {
            console.log(err);
        }
    };

     if(!user)
    {
        return(
            <div>Firstly make an account</div>
        )
    }

    return(

            <div className="card w-96 bg-base-300 card-md shadow-sm my-35 mx-auto ">
                <div className="card-body">
                    <h2 className="card-title m-auto">Update Profile</h2>

                    {   state && (<div role="alert" className="alert alert-success">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span>Updated Succesfully</span>
                            </div>)
                        }
                    
                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">To Change first name</legend>
                        <input type="text" value={fName} onChange={(e)=>setfName(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">To Change last name</legend>
                        <input type="text" value={lName} onChange={(e)=>setlName(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">To Change age </legend>
                        <input type="text" value={userAge} onChange={(e)=>setAge(e.target.value)}
                        className="input"  placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">To Change photo </legend>
                        <input type="text" value={url} onChange={(e)=>setURL(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">To Change gender</legend>
                        <input type="text" value={userGender} onChange={(e)=>setGender(e.target.value)}
                        className="input" placeholder="Type here" />
                    </fieldset>

                        

                    <div className="justify-end card-actions">
                    <button className="btn btn-primary m-auto my-5" onClick={UpdateProfile}>Save New Info</button>
                    </div>
                </div>
            </div>
    )
};

export default EditProfile;