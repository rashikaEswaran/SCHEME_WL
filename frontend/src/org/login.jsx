import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import API from "../components/formSchema/api";

function Login() {
 

  //const[email,setEmail]=useState("");
  //const[password,setPassword]=useState("");
  const[formdata,setFormdata]=useState(
   {
      name:"",
      email:"",
      password:""

   }
  )
  const navigate=useNavigate();  

  const display= async (data)=>
  {
    data.preventDefault()
    console.log("inside the display")
     try{
         const response=await API.post("/api/user/login",formdata)
       if(response.data.success===true)
       {
        console.log(response.data)
        alert("REGISTERED and stored in db");
        navigate("/userregister")
       }
      }catch(error)
      {
        console.log(error.response.data);
      }
  }
  function setdatas(e)
  { 
    e.preventDefault();
    setFormdata({
      ...formdata,
      [e.target.name]:e.target.value
    })

  }
  return ( 
      <div className="h-screen w-screen bg-slate-100 " >

      
      <div> <h1 className="bg-blue-950 text-white font-extrabold  flex justify-center items-center h-23 text-2xl">SCHEMES WELFARE</h1> </div>
       
      <div className="rounded-2xl bg-white border-2 border-black shadow-lg  shadow-black w-60 h-76 flex items-center justify-center  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex-col gap-4">
        <form onSubmit={display} className="flex flex-col gap-0.5">
         <h4>Enter Name:</h4>
         <input type="text" placeholder="name" name="name" onChange={setdatas}/>
         <br/>
         <h4>Enter Email:</h4>
         <input type="Email" placeholder="mail" name="email" onChange={setdatas}/>
         <br/>
         <h4 >Enter Password:</h4>
         <input type="password" placeholder="password" name="password" onChange={setdatas}/>
         <br/>
         <button type="submit" className="rounded-4xl bg-green-500  w-46">SUBMIT!!!</button>
         </form> 
      </div>

      </div>
      
     );
}

export default Login;
