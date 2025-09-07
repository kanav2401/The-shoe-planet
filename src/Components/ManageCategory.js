import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import './ManageCategory.css'; // Import the CSS file

function ManageCategory() {
    const [catid, setcatid] = useState();
    const [cname, setcname] = useState();
    const [cpic, setcpic] = useState(null);
    const [catdata, setcatdata] = useState([]);
    const [picname, setpicname] = useState();
    const [editmode, seteditmode] = useState(false);
    const fileInputRef = useRef(null);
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
    }, [navigate]);

    async function fetchallcat() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getallcat");
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setcatdata(resp.data.catdata);
                } else {
                    setcatdata([]);
                }
            } else {
                toast.error("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchallcat();
    }, []);

    async function addcategory(e) {
        e.preventDefault();
        try {
            const formdata = new FormData();
            formdata.append("catname", cname);
            if (cpic !== null) {
                formdata.append("catpic", cpic);
            }
            const resp = await axios.post(`http://localhost:9000/api/savecategory`, formdata);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Category added successfully");
                    oncancel();
                    fetchallcat();
                } else if (resp.data.statuscode === 0) {
                    toast.warn("Category not added");
                }
            } else {
                toast.info("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    async function updatedb() {
        try {
            const formdata = new FormData();
            formdata.append("catname", cname);
            if (cpic !== null) {
                formdata.append("catpic", cpic);
            }
            formdata.append("oldpicname", picname);
            formdata.append("cid", catid);
            const resp = await axios.put(`http://localhost:9000/api/updatecategory`, formdata);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Category updated successfully");
                    oncancel();
                    fetchallcat();
                } else if (resp.data.statuscode === 0) {
                    toast.warn("Category not updated");
                }
            } else {
                toast.info("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    async function ondel(id) {
        var userresp = window.confirm("Are you sure to delete this category?");
        if (userresp === true) {
            const resp = await axios.delete(`http://localhost:9000/api/deletecategory/${id}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Category deleted successfully");
                    fetchallcat();
                } else if (resp.data.statuscode === 0) {
                    toast.warning("Category not deleted");
                }
            } else {
                toast.info("Some error occurred");
            }
        }
    }

    function onupdate(catitem) {
        seteditmode(true);
        setcname(catitem.catname);
        setpicname(catitem.catpic);
        setcatid(catitem._id);
    }

    function oncancel() {
        seteditmode(false);
        setcname("");
        setpicname("");
        setcatid("");
        setcpic(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    }

    return (
        <>
            <div className="head-bread">
                <div className="container">
                    <ol className="breadcrumb">
                        <li><Link to="/adminhome">HOME</Link></li>
                        <li className="active">Manage Category</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <div className="login-grids">
                        <div className="col-md-6 log">
                            <h3>Manage Category</h3>
                            <div className="strip"></div>
                            <p>Welcome, please enter the following to continue.</p>
                            <form name="form1" onSubmit={addcategory}>
                                <h5>Category Name:</h5>
                                <input type="text" name="catname" value={cname} placeholder="Category Name" required onChange={(e) => setcname(e.target.value)} /><br />
                                {editmode && (
                                    <>
                                        <img src={`upload/${picname}`} alt="category" height='100' />
                                        <p>Choose new image, if required</p>
                                    </>
                                )}
                                <input type="file" name="catpic" ref={fileInputRef} onChange={(e) => setcpic(e.target.files[0])} /><br />
                                {!editmode && <input type="submit" name="btn1" value="Add" />}
                                {editmode && (
                                    <>
                                        <input type="button" className="btn btn-primary" name="btn2" value="Update" onClick={updatedb} /> &nbsp;&nbsp;
                                        <input type="button" className="btn btn-secondary" name="btn3" onClick={oncancel} value="Cancel" />
                                    </>
                                )}
                            </form>
                        </div>
                    </div>
                </div>
                {catdata.length > 0 ? (
                    <>
                        <h2>Added Categories</h2><br />
                        <table className="table table-striped">
                            <thead>
                                <tr>
                                    <th>Picture</th>
                                    <th>Category Name</th>
                                    <th>Update</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {catdata.map((item, index) => (
                                    <tr key={index}>
                                        <td><img src={`upload/${item.catpic}`} alt="category" height='75' /></td>
                                        <td>{item.catname}</td>
                                        <td><button className="btn btn-primary" onClick={() => onupdate(item)}>Update</button></td>
                                        <td><button className="btn btn-danger" onClick={() => ondel(item._id)}>Delete</button></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <p>{catdata.length} categories found</p>
                    </>
                ) : <h2>No categories found</h2>}
            </div>
        </>
    );
}

export default ManageCategory;
