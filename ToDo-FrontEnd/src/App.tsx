import {Routes,Route} from "react-router-dom";
import { BrowserRouter } from "react-router-dom";
import Body from "./Components/Body";
import Login from "./Components/Login";
import SignUp from "./Components/Signup";
import { Provider } from "react-redux";
import appStore from "./utils/appStore";
import Todo from "./Components/Todo";
import Profile from "./Components/Profile";
import EditProfile from "./Components/EditProfile";
import { Toaster } from "react-hot-toast";

function App() {

  return (
    <>
      <Toaster/>

    <Provider store={appStore}>
      <BrowserRouter basename="/">
        <Routes>
          <Route path="/" element={<Body/>}>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/signup" element={<SignUp/>}/>
          <Route path="/" element={<Todo/>}/>
          <Route path="/profile" element={<Profile/>}/>
          <Route path="/editprofile" element={<EditProfile/>}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  )
};

export default App
