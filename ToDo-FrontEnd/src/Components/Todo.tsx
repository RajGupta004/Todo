import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { BaseUrl } from "../utils/components";
import axios from "axios";

const Todo = () => {
  const user = useSelector((store) => store.user);

  const [toDo, setToDo] = useState([]);
  const [toValue,setValue] =useState("");

  const TodoAdd=async()=>{
    try{
      setValue(toValue.trim());
      if(toValue!=""){
        const res=await axios.post(BaseUrl+"/todo/add",{
          value:toValue
        },{
          withCredentials:true
        })

        setToDo([...toDo, toValue]);
    }

    setValue("");
  }
    catch(err){
      console.log(err);
    }
  };

  const DeleteToDo = async (value) => {
  try {
    await axios.delete(BaseUrl + "/todo/delete", {
      withCredentials: true,
      data: {
        value,
      },
    });

    setToDo((prev) => prev.filter((item) => item !== value));
  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    if (user) setToDo(user.toDo || []);
  }, [user]);

  return (
  <div className="pt-20 pb-24 px-4 min-h-screen bg-gradient-to-br from-teal-100 to-teal-300 text-gray-800">

  <div className="max-w-4xl mx-auto p-6 bg-white shadow-2xl rounded-2xl">
    <h1 className="text-3xl font-bold text-center mb-8 text-teal-800">📝 Your Todo List</h1>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

      {/* Todo List */}
      <div className="bg-teal-50 p-6 rounded-xl shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-teal-700">Your Tasks</h2>
        <ul className="list-disc list-inside space-y-2">
          {toDo.length === 0 ? (
            <p className="text-gray-500">No tasks yet. Add some!</p>
          ) : (
            toDo.map((e, index) => (
              <div className="flex justify-between items-center" key={index}>
                <li>{e}</li>
                <button
                  className="btn btn-soft btn-secondary btn-sm ml-4"
                  onClick={() => DeleteToDo(e)}
                >
                  🗑 Delete
                </button>
              </div>
            ))
          )}
        </ul>
      </div>

      {/* Add Todo */}
      <div className="bg-teal-50 p-6 rounded-xl shadow-md ">
        <h2 className="text-xl font-semibold mb-4 text-teal-700">Add New Task</h2>
        <div className="space-y-4">
          <input
            type="text"
            value={toValue}
            onChange={(e) => setValue(e.target.value)}
            className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-teal-500 z-0 text-teal-500"
            placeholder="Enter a new task"
          />
          <button
            className="btn bg-teal-600 text-white hover:bg-teal-700 w-full"
            onClick={TodoAdd}
          >
            ➕ Add Task
          </button>
        </div>
      </div>
    </div>
  </div>
</div>
  )}

export default Todo;
