import { useContext, useEffect, useState } from "react";
import { userContext } from "../App";
import axios from "axios";
import { toast } from "react-toastify";
import './orderSummary.css'; // Import CSS file for styling

function OrderSummary() {
    const { udata } = useContext(userContext);
    const [orderInfo, setOrderInfo] = useState({});
    
    async function fetchOrderId() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getorderid?un=" + udata.username);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setOrderInfo(resp.data.orderdata);
                } else {
                    toast.error("Error while fetching details");
                }
            } else {
                toast.error("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        if (udata !== null) {
            fetchOrderId();
        }
    }, [udata]);

    return (
        <div className="order-summary-container">
            <div className="order-summary-card">
                <h2>🎉 Thanks for shopping with us!</h2>
                <p>Your order number is: <strong>{orderInfo._id}</strong></p>
                <p>We appreciate your business and hope you enjoy your purchase.</p>
                
            </div>
        </div>
    );
}

export default OrderSummary;
