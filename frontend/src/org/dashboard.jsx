
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import API from "../components/formSchema/api";

function Dashboard() {

    const location = useLocation();

    const [userdata, setUserdata] = useState({});
    const [userdetails, setUserdetails] = useState([]);

    useEffect(() => {
        setUserdata(location.state || {});
    }, [location.state]);


    useEffect(() => {
        const getdata = async () => {
            try {

                const token = localStorage.getItem("token");

                if (!token) {
                    console.log("Token not found. Kindly login.");
                    return;
                }

                const response = await API.get("/api/users/getuser",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (response.data.success === true) {
                    setUserdetails(response.data.data);
                } else {
                    console.log(response.data.message);
                }

            } catch (error) {
                console.log(
                    error.response?.data || error.message
                );
            }
        };
        getdata();

    }, []);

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


            <table> 

        <thead>
            <tr>
            <th>S.no</th>
            <th>user_id</th>
            <th>name</th>
            <th>email</th>
            </tr>
        </thead>
        <tbody>
            {userdetails.map((user,index)=>(
                <tr key={user._id}>
                    <td>{index+1}</td>
                    <td>{user._id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                </tr>

            ))}
        </tbody>
       </table>
        </div>
        
    );
}

export default Dashboard;