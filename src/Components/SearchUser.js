import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import './SearchUser.css';  // Import external CSS for styling

function SearchUser() {
    const [uname, setuname] = useState();
    const [msg, setmsg] = useState();
    const [flag, setflag] = useState(false);
    const [udata, setudata] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        if (sessionStorage.getItem("userdata") === null) {
            toast.error("Please login first to access this page");
            navigate("/login");
        } else {
            var uinfo = JSON.parse(sessionStorage.getItem("userdata"));
            if (uinfo.usertype !== "admin") {
                toast.error("Please login first to access this page");
                navigate("/login");
            }
        }
    }, []);
    async function searchuser(e) {
        e.preventDefault();
        try {
            const resp = await axios.get(`http://localhost:9000/api/searchuser?un=${uname}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 0) {
                    setmsg("Incorrect Username");
                    setflag(false);
                } else if (resp.data.statuscode === 1) {
                    setmsg("");
                    setflag(true);
                    setudata(resp.data.searchdata[0]);
                }
            } else {
                setmsg("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li>
                            <Link to="/adminhome">
                                <span className="glyphicon glyphicon-home" aria-hidden="true"></span> Home
                            </Link>
                        </li>
                        <li className="active">Search User</li>
                    </ol>
                </div>
            </div>

            <div className="search-user-container">
                <div className="search-user-card">
                    <h2>Search User</h2>
                    <div className="search-user-form">
                        <form name="form1" onSubmit={searchuser}>
                            <input
                                type="email"
                                name="un"
                                className="search-input"
                                placeholder="Email Address (Username)"
                                required
                                onChange={(e) => setuname(e.target.value)}
                            />
                            <input type="submit" name="btn" className="search-btn" value="Search" />
                            <br />
                            {msg && <p className="error-msg">{msg}</p>}
                            {flag && (
                                <div className="user-details">
                                    <p><b>Name:</b> {udata.pname}</p>
                                    <p><b>Phone:</b> {udata.phone}</p>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default SearchUser;
