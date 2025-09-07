import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
// import './ListofUsers.css'; // Import the CSS file

function ListofUsers() {
    const [membsdata, setmembsdata] = useState([]);
    const navigate = useNavigate();

    async function fetchusers() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getallusers");
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setmembsdata(resp.data.membersdata);
                } else {
                    setmembsdata([]);
                }
            } else {
                toast.error("Some error occurred");
            }
        } catch (err) {
            toast.error(err.message);
        }
    }

    useEffect(() => {
        fetchusers();
    }, []);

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
    }, [navigate]);

    async function onmembdel(id) {
        var userresp = window.confirm("Are you sure to delete?");
        if (userresp === true) {
            const resp = await axios.delete(`http://localhost:9000/api/deluser/${id}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("User deleted successfully");
                    fetchusers();
                } else if (resp.data.statuscode === 0) {
                    toast.warn("User not deleted");
                }
            } else {
                toast.error("Some error occurred");
            }
        }
    }

    return (
        <>
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">List of Users</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    {membsdata.length > 0 ? (
                        <>
                            <h2>List of Users</h2>
                            <br />
                            <table className="table table-striped table-responsive">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Phone</th>
                                        <th>Username</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {membsdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>{item.pname}</td>
                                            <td>{item.phone}</td>
                                            <td>{item.username}</td>
                                            <td><button className="btn btn-danger" onClick={() => onmembdel(item._id)}>Delete</button></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <br />
                            <p>{membsdata.length} members found</p>
                        </>
                    ) : (
                        <h2>No users found</h2>
                    )}
                </div>
            </div>
        </>
    );
}

export default ListofUsers;
