import axios from "axios";
import { useState } from "react"
import { Link } from "react-router-dom"
function Signup() {
    const [name,setname] = useState();
    const [phone,setphone] = useState();
    const [uname,setuname] = useState();
    const [pass,setpass] = useState();
    const [cpass,setcpass] = useState();
    const [msg,setmsg] = useState();
    const [terms,setterms] = useState(false);
    async function onregister(e)
    {
        e.preventDefault();//it will prevent form from getting submit
        if(terms===true)
        {
            if(pass===cpass)
            {
                const regdata={name,phone,uname,pass}
                try
                {
                    const resp =  await axios.post("http://localhost:9000/api/signup",regdata)
                    if(resp.status===200)
                    {
                        setmsg(resp.data.msg)
                    }
                    else
                    {
                        setmsg(resp.data.msg)
                    }
                }
                catch(err)
                {
                    setmsg(err.message);
                }
            }
            else{
                setmsg("Password and confirm password doesn't match")
            }
        }
        else{
            setmsg("Please accept terms & conditions")
        }
    }
    return (
        <>
        <div class="head-bread">
            <div class="container">
                <ol class="breadcrumb">
                    <li><a href="index.html">HOME</a></li>
                    <li class="active">SIGNUP</li>
                </ol>
            </div>
        </div>
        <div class="reg-form">
		<div class="container">
			<div class="reg">
				<h3>Register Now</h3>
				<p>Welcome, please enter the following details to continue.</p>
				<p>If you have previously registered with us, <Link to="/login">click here</Link></p>
				 <form name="form1" onSubmit={onregister} >
					<ul>
						<li class="text-info">Full Name: </li>
						<li><input type="text" name="pname" onChange={(e)=>setname(e.target.value)}  required=" " /></li>
					</ul>
					<ul>
						<li class="text-info">Mobile Number: </li>
						<li><input type="text" name="phone" onChange={(e)=>setphone(e.target.value)} placeholder="Phone..." required=" "/></li>
					 </ul>				 
					<ul>
						<li class="text-info">Email: </li>
						<li><input type="text" name="un" onChange={(e)=>setuname(e.target.value)} placeholder="Email Address(Username)" required=" "/></li>
					</ul>
					<ul>
						<li class="text-info">Password: </li>
						<li><input type="password" name="pass" onChange={(e)=>setpass(e.target.value)} placeholder="Password" required=" " /></li>
					</ul>
					<ul>
						<li class="text-info">Confirm Password:</li>
						<li><input type="password" name="cpass" onChange={(e)=>setcpass(e.target.value)}placeholder="Password Confirmation" required=" "/></li>
					</ul>			
                    <div className="check">
                                    <label className="checkbox">
                                        <input type="checkbox" name="cbx1" onChange={(e)=>setterms(e.target.checked)}/><i> </i>I accept the terms and conditions</label>
                    </div>			
					<input type="submit" name="btn" value="Register"/>
				</form>
                {msg}
			</div>
		</div>
	</div>
        </>
    )
}
export default Signup