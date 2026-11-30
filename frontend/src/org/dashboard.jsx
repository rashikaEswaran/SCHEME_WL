import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Dashboard()
{
    const location=useLocation();
    const[userdata,setUserdata]=useState("");
    function display()
    {
        console.log(userdata)
    }
    const checkendpoint=async ()=>
    {
        const response=await API.get("/api/get");
        console.log(data)
    }

    useEffect(()=>
    {
        setUserdata(location.state);

    },)


    return(
        <div>
            <div className="h-23  bg-blue-950 font-extrabold text-white ">
                 <h3 className="text-left">HI! {userdata.name}</h3>
                <h1 className="text-3xl flex items-center justify-center">Org Dashboard</h1>
            </div>
            <nav className="bg-amber-100 h-10 flex items-center justify-center flex-row gap-10">
                <Link to={"/userregister"} className="rounded-4xl bg-amber-300 text-black w-45  text-center" >User Register</Link>
                <Link to={"/schemeregister" }className="rounded-4xl bg-amber-300 text-black w-45 text-center ">Scheme Register</Link>
                <Link to={"/orgsetting" } className="rounded-4xl bg-amber-300 w-45 text-center">Settings</Link>
            </nav>
            <button type="button" onClick={checkendpoint}>BUTTON</button>
        </div>
        
    );
}

export default Dashboard;