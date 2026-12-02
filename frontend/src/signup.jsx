import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { signupschema } from "./components/formSchema/signupschema";
import toast from "react-hot-toast";

function signup() {




    const navigate=useNavigate();
    const {register,handleSubmit,formState:{errors}}=useForm({resolver:zodResolver(signupschema)})
    
  
    const submit=async (data)=>{
        try{
            const response=await API.post("/api/users/signup",data)
            if(response.data.success===true)
            {
                toast.success("SignUp Success")
                navigate("/orgdashboard")
            }

        }catch(error)
        {
           if(error.response.status === 409)
        {
            toast.error("User Already Exists. Kindly Login")
            navigate("/login")
        }
        else{
            toast.error("Something went wrong")
        }
        }
    }





    return ( 
        <div>
      <div> <h1 className="bg-blue-950 text-white font-extrabold  flex justify-center items-center h-23 text-2xl">USER REGISTERATION</h1> </div>
 
      <div className="rounded-2xl bg-white border-2 border-black shadow-lg  shadow-black w-70 h-94 flex items-center justify-center  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ">
      <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-2">
       <input type="text" placeholder="Enter your name:" {...register("name")}/>
       <p>{errors.name?.message}</p>
       <input type="number" placeholder="Enter your age:" {...register("age")}/>
       <p>{errors.age?.message}</p>
       <input type="email" placeholder="Enter your email:" {...register("email")}/>
       <p>{errors.email?.message}</p>
       <input type="password" placeholder="Enter your password:" {...register("password")}/>
       <p>{errors.password?.message}</p>
       <input type="text" placeholder="Enter your panid:" {...register("panid")}/>
       <button type="submit"> Signup</button>
       </form>
       
       </div>
    </div>
     );
}

export default signup;