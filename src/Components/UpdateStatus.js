import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";

function UpdateStatus() {
    const [newStatus, setNewStatus] = useState("");
    const [params] = useSearchParams();
    const orderId = params.get("oid");
    const navigate = useNavigate();

    useEffect(() => {
        if (!sessionStorage.getItem("userdata")) {
            toast.error("Please login first to access this page");
            navigate("/login");
        } else {
            const userInfo = JSON.parse(sessionStorage.getItem("userdata"));
            if (userInfo.usertype !== "admin") {
                toast.error("Please login as an admin to access this page");
                navigate("/login");
            }
        }
    }, [navigate]);

    const onUpdateStatus = async (e) => {
        e.preventDefault();
        const updateData = { newst: newStatus, orderid: orderId };

        try {
            const resp = await axios.put("http://localhost:9000/api/updatestatus", updateData);
            if (resp.status === 200) {
                if (resp.data.statuscode === 0) {
                    toast.error("Error while updating status");
                } else if (resp.data.statuscode === 1) {
                    toast.success("Status updated successfully");
                    navigate("/vieworders");
                }
            } else {
                toast.error("An error occurred while updating the status");
            }
        } catch (err) {
            toast.error(err.message);
        }
    };

    return (
        <>
            {/* Breadcrumbs */}
            <div className="breadcrumbs">
                <div className="container">
                    <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
                        <li><Link to="/"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
                        <li className="active">Update Status</li>
                    </ol>
                </div>
            </div>

            {/* Update Status Form */}
            <div className="update-status-page">
                <div className="container">
                    <h2 className="page-title">Update Order Status</h2>

                    <div className="form-container animated wow slideInUp" data-wow-delay=".5s">
                        <form onSubmit={onUpdateStatus}>
                            <div className="form-group">
                                <label htmlFor="newstatus">New Status</label>
                                <select
                                    name="newstatus"
                                    id="newstatus"
                                    className="form-control"
                                    value={newStatus}
                                    onChange={(e) => setNewStatus(e.target.value)}
                                    required
                                >
                                    <option value="">Choose New Status</option>
                                    <option value="Confirmed">Confirmed</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="In-Transit">In-Transit</option>
                                    <option value="Out for Delivery">Out for Delivery</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                    <option value="Returned">Returned</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <input type="submit" className="btn btn-primary btn-block" value="Update Status" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            {/* Additional Styles */}
            <style>{`
                .update-status-page {
                    padding: 50px 0;
                }

                .page-title {
                    font-size: 2rem;
                    margin-bottom: 30px;
                    text-align: center;
                    font-weight: bold;
                }

                .form-container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: #f7f7f7;
                    padding: 20px;
                    border-radius: 8px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }

                .form-group {
                    margin-bottom: 20px;
                }

                .form-group label {
                    font-size: 1rem;
                    margin-bottom: 5px;
                    display: block;
                }

                .form-control {
                    width: 100%;
                    padding: 10px;
                    font-size: 1rem;
                    border: 1px solid #ccc;
                    border-radius: 4px;
                }

                .btn {
                    background-color: #007bff;
                    color: #fff;
                    padding: 10px 15px;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-size: 1rem;
                }

                .btn:hover {
                    background-color: #0056b3;
                }
            `}</style>
        </>
    );
}

export default UpdateStatus;
