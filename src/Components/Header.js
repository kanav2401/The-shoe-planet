import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { userContext } from "../App";
import './Header.css'; // Import your CSS file

function Header() {
    const { udata, setudata } = useContext(userContext);
    const navigate = useNavigate();

    const [sterm, setsterm] = useState("");

    function onlogout() {
        setudata(null);
        sessionStorage.clear();
        navigate("/homepage");
    }

    function gotocart() {
        navigate("/showcart");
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
                            <div className="cart" onClick={gotocart}>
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
                                    <button type="button" className="navbar-toggle" data-toggle="collapse" data-target="#navbar-collapse">
                                        <span className="sr-only">Toggle navigation</span>
                                        <span className="icon-bar"></span>
                                        <span className="icon-bar"></span>
                                        <span className="icon-bar"></span>
                                    </button>
                                </div>
                                <div className="collapse navbar-collapse" id="navbar-collapse">
                                    <ul className="nav navbar-nav">
                                        <li><Link to="/homepage">Home</Link></li>
                                        <li><Link to="/categories">Categories</Link></li>
                                        <li><Link to="/contactus">Contact Us</Link></li>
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

export default Header;
