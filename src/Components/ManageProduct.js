import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function ManageProduct() {
    const [catid, setcatid] = useState("");
    const [pid, setpid] = useState("");
    const [pname, setpname] = useState("");
    const [rate, setrate] = useState("");
    const [dis, setdis] = useState("");
    const [stock, setstock] = useState("");
    const [descp, setdescp] = useState("");
    const [cname, setcname] = useState("");
    const [picture, setpicture] = useState(null);
    const navigate = useNavigate();

    const [catdata, setcatdata] = useState([]);
    const [prodsdata, setprodsdata] = useState([]);

    const [picname, setpicname] = useState("");
    const [editmode, seteditmode] = useState(false);
    const fileInputRef = useRef(null);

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
                alert("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchallcat();
    }, []);

    useEffect(() => {
        if (catid !== "") {
            fetchprodsbycat();
        }
    }, [catid]);

    async function fetchprodsbycat() {
        try {
            const resp = await axios.get(`http://localhost:9000/api/fetchprodsbycatid?cid=${catid}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setprodsdata(resp.data.proddata);
                } else {
                    setprodsdata([]);
                    toast.info("No products found");
                }
            } else {
                alert("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    async function addproduct(e) {
        e.preventDefault();
        try {
            const formdata = new FormData();
            formdata.append("catid", catid);
            formdata.append("pname", pname);
            formdata.append("rate", rate);
            formdata.append("dis", dis);
            formdata.append("stock", stock);
            formdata.append("descp", descp);

            if (picture !== null) {
                formdata.append("picture", picture);
            }

            const resp = await axios.post(`http://localhost:9000/api/saveproduct`, formdata);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Product added successfully");
                    oncancel();
                    fetchprodsbycat();
                } else if (resp.data.statuscode === 0) {
                    toast.warn("Product not added");
                }
            } else {
                alert("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    async function updateProduct() {
        try {
            const formdata = new FormData();
            formdata.append("pname", pname);
            formdata.append("rate", rate);
            formdata.append("dis", dis);
            formdata.append("stock", stock);
            formdata.append("descp", descp);

            if (picture !== null) {
                formdata.append("prodpic", picture);
            }
            formdata.append("oldpicname", picname);
            formdata.append("prodid", pid);
            const resp = await axios.put(`http://localhost:9000/api/updateproduct`, formdata);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Product updated successfully");
                    oncancel();
                    fetchprodsbycat();
                } else if (resp.data.statuscode === 0) {
                    toast.warn("Product not updated");
                }
            } else {
                alert("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    async function ondel(id) {
        var userresp = window.confirm("Are you sure to delete this product?");
        if (userresp === true) {
            const resp = await axios.delete(`http://localhost:9000/api/delproduct/${id}`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    toast.success("Product deleted successfully");
                    fetchprodsbycat();
                } else if (resp.data.statuscode === 0) {
                    toast.warning("Product not deleted");
                }
            } else {
                toast.info("Some error occurred");
            }
        }
    }

    function editProduct(catitem) {
        seteditmode(true);
        setpname(catitem.pname); // Corrected key
        setpicname(catitem.picture);
        setpid(catitem._id);
        setcatid(catitem.catid);
        setrate(catitem.rate); // Corrected key
        setdis(catitem.dis); // Corrected key
        setstock(catitem.stock); // Corrected key
        setdescp(catitem.descp); // Corrected key
    }

    function oncancel() {
        seteditmode(false);
        setpname("");
        setpicture(null); // Correctly reset picture state
        setpid("");
        setrate("");
        setdis("");
        setstock("");
        setdescp("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    }

    return (
        <>
            <div className="head-bread">
                <div className="container">
                    <ol className="breadcrumb">
                        <li>
                            <Link to="/adminhome">HOME</Link>
                        </li>
                        <li className="active">Manage Product</li>
                    </ol>
                </div>
            </div>
            <div className="login">
                <div className="container">
                    <div className="login-grids">
                        <div className="col-md-6 log">
                            <h3>Manage Product</h3>
                            <div className="strip"></div>
                            <p>Welcome, please enter the following to continue.</p>
                            <form name="form1" onSubmit={addproduct}>
                                <select name="cat" className="form-control" onChange={(e) => setcatid(e.target.value)} value={catid}>
                                    <option value="">Choose Category</option>
                                    {catdata.map((item, index) => (
                                        <option value={item._id} key={index}>
                                            {item.catname}
                                        </option>
                                    ))}
                                </select>

                                <input
                                    type="text"
                                    name="prodname"
                                    value={pname}
                                    placeholder="Product Name"
                                    required
                                    onChange={(e) => setpname(e.target.value)}
                                />
                                <input
                                    type="text"
                                    name="rate"
                                    value={rate}
                                    placeholder="Rate"
                                    required
                                    onChange={(e) => setrate(e.target.value)}
                                />
                                <br />

                                <input
                                    type="text"
                                    name="dis"
                                    value={dis}
                                    placeholder="Discount (in percent, do not add % symbol)"
                                    required
                                    onChange={(e) => setdis(e.target.value)}
                                />
                                <br />

                                <input
                                    type="text"
                                    name="stock"
                                    value={stock}
                                    placeholder="Stock"
                                    required
                                    onChange={(e) => setstock(e.target.value)}
                                />
                                <br />

                                <textarea
                                    name="des"
                                    placeholder="Description"
                                    className="form-control"
                                    value={descp}
                                    onChange={(e) => setdescp(e.target.value)}
                                ></textarea>
                                <br />

                                {editmode ? (
                                    <>
                                        <img src={`upload/${picname}`} alt="product" height="100" />
                                        Choose new image, if required
                                        <br />
                                        <br />
                                    </>
                                ) : null}

                                <input type="file" name="ppic" ref={fileInputRef} onChange={(e) => setpicture(e.target.files[0])} />
                                <br />

                                {!editmode && <input type="submit" name="btn1" value="Add" />}

                                {editmode ? (
                                    <>
                                        <input type="button" className="btn btn-primary" name="btn2" value="Update" onClick={updateProduct} /> &nbsp;
                                        <input type="button" className="btn btn-primary" name="btn3" onClick={oncancel} value="Cancel" />
                                    </>
                                ) : null}
                            </form>
                        </div>
                        <br />
                        <br />
                    </div>

                    {prodsdata.length > 0 ? (
                        <>
                            <h2>Added Products</h2>
                            <br />
                            <table className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th>Picture</th>
                                        <th>Product Name</th>
                                        <th>Update</th>
                                        <th>Delete</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {prodsdata.map((item, index) => (
                                        <tr key={index}>
                                            <td>
                                                <img src={`upload/${item.picture}`} alt="product" height="75" />
                                            </td>
                                            <td>{item.pname}</td>
                                            <td>
                                                <button className="btn btn-primary" onClick={() => editProduct(item)}>
                                                    Update
                                                </button>
                                            </td>
                                            <td>
                                                <button className="btn btn-danger" onClick={() => ondel(item._id)}>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            <br />
                            {prodsdata.length} products found
                        </>
                    ) : null}
                </div>
            </div>
        </>
    );
}

export default ManageProduct;
