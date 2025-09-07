import axios from "axios";
import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { userContext } from "../App";
function Login() {
    const [uname,setuname]=useState();
    const [pass,setpass]=useState();
    const [msg,setmsg]=useState();
    const navigate = useNavigate();

    const {setudata} = useContext(userContext);

    async function onlogin(e)
    {
        e.preventDefault();
        const logindata = {uname,pass};
        try
        {
            const resp =  await axios.post("http://localhost:9000/api/login",logindata)
            if(resp.status===200)
            {
                if(resp.data.statuscode===0)
                {
                    setmsg("Incorrect Username/Password")
                }
                else if(resp.data.statuscode===1)
                {
                    setudata(resp.data.pdata);
                    sessionStorage.setItem("userdata", JSON.stringify(resp.data.pdata));
                    navigate("/homepage")
                }
            }
            else
            {
                setmsg("Some error occured");
            }
        }
        catch(err)
        {
            
        }
    }
    return (
    <>
    <div class="head-bread">
            <div class="container">
                <ol class="breadcrumb">
                    <li><a href="index.html">HOME</a></li>
                    <li class="active">LOGIN</li>
                </ol>
            </div>
        </div>
        <div class="login">
            <div class="container">
                <div class="login-grids">
                    <div class="col-md-6 log">
                             <h3>Login</h3>
                             <div class="strip"></div>
                             <p>Welcome, please enter the following to continue.</p>
                             <form name="form1" onSubmit={onlogin}>
                                 <h5>User Name:</h5>	
                                 <input type="text" name="un" placeholder="Email Address(Username)" required=" " onChange={(e)=>setuname(e.target.value)}/>
                                 <h5>Password:</h5>
                                 <input type="password" name="pass" placeholder="Password" required=" " onChange={(e)=>setpass(e.target.value)}/><br/>					
                                 <input type="submit" name="btn" value="Login"/>
                             </form>
                             {msg}
                    </div>
                    <div class="col-md-6 login-right">
                            <h3>New Registration</h3>
                            <div class="strip"></div>
                            <p>By creating an account with our store, you will be able to move through the checkout process faster, store multiple shipping addresses, view and track your orders in your account and more.</p>
                            Click <Link to="/register"> here </Link> to create an account.
                    </div>
                    <div class="clearfix"></div>
                </div>
            </div>
        </div>
        
    </>
    )
}
export default Login