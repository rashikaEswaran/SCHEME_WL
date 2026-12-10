import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import API from "./components/formSchema/api";

function Login() {
 

  //const[email,setEmail]=useState("");
  //const[password,setPassword]=useState("");
  const[formdata,setFormdata]=useState(
   {
      email:"",
      password:"",
      role:"user"

   }
  )

  const navigate=useNavigate();  

  const display= async (e)=>{
      e.preventDefault();

     try{
      const response = await API.post("/api/users/loginverify", formdata)
      if(response.data.success === true){

        localStorage.setItem("token",response.data.token)
          localStorage.setItem("role", response.data.user.role);


         if (response.data.user.role === "admin") {
                          toast.success("login success!")
                          navigate("/orgdashboard");
                    } else {
                          toast.success("login success!")
                          navigate("/userdashboard");

                        }
      }
    } catch(error){
      if(error.response.status === 404)
              {
                  toast.error("User Doesn't Exists. Kindly Signup")
                  navigate("/signup")
              }
         console.log(error.response)
    }
  }
  

  function setdatas(e)
  { 
    setFormdata({
      ...formdata,
      [e.target.name]:e.target.value
    })

  }
  return ( 
      <div className="h-screen w-screen bg-slate-100 " >       
      <div className="rounded-2xl bg-white border-2 border-black shadow-lg  shadow-black w-60 h-76 flex items-center justify-center  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex-col gap-4">
        <form onSubmit={display} className="flex flex-col gap-0.5">
         <h4>Enter Email:</h4>
         <input type="Email" placeholder="mail" name="email" onChange={setdatas}/>
         <br/>
         <h4 >Enter Password:</h4>
         <input type="password" placeholder="password" name="password" onChange={setdatas}/>
         <br/>
         <select name="role"  onChange={setdatas}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
         <button type="submit" className="rounded-4xl bg-green-500  w-46">SUBMIT!!!</button>
         </form> 
      </div>

      </div>
      
     );
}

export default Login;
