
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const Profile=()=>{

    const user=useSelector((store)=>store.user);
    const navigate=useNavigate();

    const handleEdit=async()=>{
        navigate("/editprofile");
    }
    
      if (!user) {
        return (
          <div className="flex justify-center items-center min-h-screen">
            <p className="text-white">Loading profile...</p>
          </div>
        );
      }; 

    return(
        <>
            <div className="card card-side bg-base-200 shadow-sm my-53 d1">
                <figure className="d2">
                    <img
                    src={user.photoUrl}
                    alt="Image of user" />
                </figure>
                <div className="card-body">
                    <h2 className="card-title">Name: {user.firstName} {user.lastName}</h2>
                    <p>Age: {user.age}</p>
                    <p>Gender: {user.gender} </p>
                    <p>Email: {user.email} </p>
                    <div className="card-actions justify-end">
                    <button className="btn btn-primary" onClick={handleEdit}>Update Profile</button>
                    </div>
                </div>
            </div>
        </>
    )
};

export default Profile;