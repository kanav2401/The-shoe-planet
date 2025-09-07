import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import { userContext } from "../App";
import './style.css'; // Import the CSS file

function Details() {
  const [params] = useSearchParams();
  const prodid = params.get("pid");

  const [proddata, setProdData] = useState({});
  const [remcost, setRemCost] = useState(0);
  const [qty, setQty] = useState(1);
  const [tc, setTc] = useState(0);
  const [stock, setStock] = useState([]);
  const navigate = useNavigate();

  const { udata } = useContext(userContext);

  useEffect(() => {
    fetchProdDetails();
  }, [prodid]);

  useEffect(() => {
    if (proddata.Rate && proddata.Discount) {
      setRemCost(proddata.Rate - (proddata.Discount * proddata.Rate) / 100);
    }
    let stockArr = [];
    const maxStock = Math.min(10, proddata.Stock || 0);
    for (let i = 1; i <= maxStock; i++) {
      stockArr.push(i);
    }
    setStock(stockArr);
  }, [proddata]);

  useEffect(() => {
    setTc(remcost * qty);
  }, [qty, remcost]);

  async function fetchProdDetails() {
    try {
      const resp = await axios.get(`http://localhost:9000/api/getproddetails?pid=${prodid}`);
      if (resp.status === 200 && resp.data.statuscode === 1) {
        setProdData(resp.data.proddata);
      } else {
        setProdData({});
      }
    } catch (err) {
      alert(err.message);
    }
  }

  async function addToCart() {
    if (!sessionStorage.getItem("userdata") || !udata) {
      toast.info("Please login to add to cart");
      navigate("/login");
    } else {
      const cartdata = {
        pid: prodid,
        picture: proddata.picture,
        pname: proddata.pname,
        rate: remcost,
        qty: qty,
        tc: tc,
        username: udata.username,
      };
      try {
        const resp = await axios.post("http://localhost:9000/api/savetocart", cartdata);
        if (resp.status === 200 && resp.data.statuscode === 1) {
          navigate("/showcart");
        } else {
          toast.warning("Problem while adding to cart, try again");
        }
      } catch (err) {
        toast.warning(err.message);
      }
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <div className="container">
          <ol className="breadcrumb breadcrumb1 animated wow slideInLeft" data-wow-delay=".5s">
            <li><Link to="/homepage"><span className="glyphicon glyphicon-home" aria-hidden="true"></span>Home</Link></li>
            <li className="active">Product Details</li>
          </ol>
        </div>
      </div>
      <div className="products">
        <div className="container">
          <div className="agileinfo_single">
            <div className="agileinfo_single_left">
              <img id="example" src={`upload/${proddata.picture}`} alt={proddata.pname} className="img-responsive" />
            </div>
            <div className="agileinfo_single_right">
              <h2>{proddata.pname}</h2>
              <div className="w3agile_description">
                <h4>Description :</h4>
                <p>{proddata.Description}</p>
              </div>
              <div className="snipcart-item block">
                <div className="snipcart-thumb agileinfo_single_right_snipcart">
                  <h4 className="m-sing">₹{remcost}<span>₹{proddata.Rate}</span></h4>
                </div>
                {proddata.Stock > 0 ? (
                  <div className="snipcart-details agileinfo_single_right_details">
                    <form name="form1">
                      <fieldset>
                        <select name="qty" className="form-control" onChange={(e) => setQty(e.target.value)}>
                          <option value="">Choose Quantity</option>
                          {stock.map((item, index) => (
                            <option key={index} value={item}>{item}</option>
                          ))}
                        </select><br />
                        <input type="button" name="submit" value="Add to cart" onClick={addToCart} className="button" />
                      </fieldset>
                    </form>
                  </div>
                ) : (
                  <b>Out of Stock</b>
                )}
              </div>
            </div>
            <div className="clearfix"></div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Details;
