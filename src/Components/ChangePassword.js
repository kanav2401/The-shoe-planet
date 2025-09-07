import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../App";
import { toast } from "react-toastify";
import './ChangePassword.css';  // Import external CSS for styling

function ChangePassword() {
    const [currpass, setcurrpass] = useState();
    const [newpass, setnewpass] = useState();
    const [cnewpass, setcnewpass] = useState();
    const [msg, setmsg] = useState();
    const navigate = useNavigate();

    const { udata, setudata } = useContext(userContext);

    useEffect(() => {
        if (sessionStorage.getItem("userdata") === null) {
            toast.error("Please login to access the page");
            navigate("/login");
        }   
    }, []);

    async function onlogin(e) {
        e.preventDefault();
        const uname = udata.username;
        const apidata = { currpass, newpass, uname };
        try {
            if (newpass === cnewpass) {
                const resp = await axios.put("http://localhost:9000/api/changepassword", apidata);
                if (resp.status === 200) {
                    if (resp.data.statuscode === 0) {
                        toast.info("Current Password Incorrect");
                    } else if (resp.data.statuscode === 1) {
                        toast.success("Password changed successfully");
                        setudata(null);
                        sessionStorage.clear();
                        navigate("/homepage");
                    }
                } else {
                    setmsg("Some error occurred");
                }
            } else {
                toast.warning("New Password and Confirm New Password do not match");
            }
        } catch (err) {
            setmsg("An error occurred. Please try again.");
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li>
                            <Link to="/">
                                <span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home
                            </Link>
                        </li>
                        <li className="active">Change Password</li>
                    </ol>
                </div>
            </div>

            <div className="password-container">
                <div className="password-card">
                    <h2>Change Password</h2>
                    <div className="password-form">
                        <form name="form1" onSubmit={onlogin}>
                            <input
                                type="password"
                                name="currpass"
                                className="password-input"
                                placeholder="Current Password"
                                required
                                onChange={(e) => setcurrpass(e.target.value)}
                            />
                            <input
                                type="password"
                                name="newpass"
                                className="password-input"
                                placeholder="New Password"
                                required
                                onChange={(e) => setnewpass(e.target.value)}
                            />
                            <input
                                type="password"
                                name="cnewpass"
                                className="password-input"
                                placeholder="Confirm New Password"
                                required
                                onChange={(e) => setcnewpass(e.target.value)}
                            />
                            <input type="submit" name="btn" className="password-btn" value="Change Password" />
                            {msg && <p className="error-msg">{msg}</p>}
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ChangePassword;
