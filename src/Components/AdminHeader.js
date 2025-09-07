import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../App";
import { toast } from "react-toastify";
import './Header.css'; 

function AdminHeader() {
    const { udata, setudata } = useContext(userContext);
    const navigate = useNavigate();

    const [sterm, setsterm] = useState("");

    useEffect(() => {
        if (sessionStorage.getItem("userdata") === null) {
            toast.error("Please login first to access this page");
            navigate("/login");
        } else {
            const uinfo = JSON.parse(sessionStorage.getItem("userdata"));
            if (uinfo.usertype !== "admin") {
                toast.error("Access restricted to admin users");
                navigate("/login");
            }
        }
    }, [navigate]);

    function onlogout() {
        setudata(null);
        sessionStorage.clear();
        navigate("/homepage");
    }

    function onsearch() {
        navigate("/searchresults?s=" + sterm);
    }

    return (
        <>
            <div className="header">
                <div className="container">
                    <div className="header-top">
                        <div className="welcome-message">
                            {udata === null ? <p>Welcome Guest</p> : <p>Welcome {udata.pname}</p>}
                        </div>
                        <div className="logo">
                            <Link to="/homepage">SHOE PLANET</Link>
                        </div>
                        <div className="user-actions">
                            <Link to="/register">Sign up</Link>
                            <Link to="/login">Login</Link>
                            <Link to="/changepassword">Change Password</Link>
                            <button className="btn btn-primary" onClick={onlogout}>Logout</button>
                            <div className="cart" onClick={() => navigate("/showcart")}>
                                <h3>
                                    <div className="total">
                                        <span className="cart-total">Cart</span>
                                    </div>
                                </h3>
                            </div>
                        </div>
                    </div>
                    <div className="header-bottom">
                        <div className="nav-menu">
                            <nav className="navbar">
                                <div className="navbar-header">
                                    <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#admin-navbar-collapse">
                                        <span className="sr-only">Toggle navigation</span>
                                        <span className="icon-bar"></span>
                                        <span className="icon-bar"></span>
                                        <span className="icon-bar"></span>
                                    </button>
                                </div>
                                <div className="collapse navbar-collapse" id="admin-navbar-collapse">
                                    <ul className="nav navbar-nav">
                                        <li><Link to="/managecategory">Manage Category</Link></li>
                                        <li><Link to="/manageproduct">Manage Product</Link></li>
                                        <li><Link to="/listofusers">Users</Link></li>
                                        <li><Link to="/searchuser">Search User</Link></li>
                                        <li><Link to="/vieworders">Orders</Link></li>
                                    </ul>
                                    <form className="navbar-form navbar-right" onSubmit={(e) => { e.preventDefault(); onsearch(); }}>
                                        <div className="form-group">
                                            <input type="text" className="form-control" placeholder="Search" value={sterm} onChange={(e) => setsterm(e.target.value)} />
                                            <button type="submit" className="btn btn-default">Search</button>
                                        </div>
                                    </form>
                                </div>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AdminHeader;
