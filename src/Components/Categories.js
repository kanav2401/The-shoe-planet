import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import './Categories.css'; 

function Categories() {
    const [catdata, setcatdata] = useState([]);

    async function fetchallcat() {
        try {
            const resp = await axios.get("http://localhost:9000/api/getallcat")
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setcatdata(resp.data.catdata);
                } else {
                    setcatdata([]);
                }
            } else {
                toast.info("Some error occurred");
            }
        } catch (err) {
            toast.error(err.message);
        }
    }

    useEffect(() => {
        fetchallcat();
    }, []);

    return (
        <div className="categories">
            <div className="container">
                {catdata.map((item, index) => (
                    <div className="category-card" key={index}>
                        <Link to={`/products?cat=${item._id}`} className="category-link">
                            <div className="category-image-wrapper">
                                <img
                                    className="category-image"
                                    title={item.catname}
                                    alt={item.catname}
                                    src={`upload/${item.catpic}`}
                                />
                            </div>
                            <div className="category-info">
                                <p className="category-name">{item.catname}</p>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Categories;
