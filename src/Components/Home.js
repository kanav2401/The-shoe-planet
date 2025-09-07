import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Slide } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';
import './Home.css'; // Import your CSS file

const spanStyle = {
    padding: '20px',
    background: '#efefef',
    color: '#000000'
}

const divStyle = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundSize: 'cover',
    height: '400px'
}

const slideImages = [
    {
        url: 'images/b1.jpg',
        
    },
    {
        url: 'images/b2.jpg',
       
    },
    {
        url: 'images/b3.jpg',
        
    }
];

function Home() {
    const [prodsdata, setprodsdata] = useState([]);

    async function fetchlatestprods() {
        try {
            const resp = await axios.get(`http://localhost:9000/api/fetchnewprods`);
            if (resp.status === 200) {
                if (resp.data.statuscode === 1) {
                    setprodsdata(resp.data.proddata);
                } else {
                    setprodsdata([]);
                }
            } else {
                alert("Some error occurred");
            }
        } catch (err) {
            alert(err.message);
        }
    }

    useEffect(() => {
        fetchlatestprods();
    }, []);

    return (
        <>
            <div className="slide-container">
                <Slide>
                    {slideImages.map((slideImage, index) => (
                        <div key={index}>
                            <div style={{ ...divStyle, backgroundImage: `url(${slideImage.url})` }}>
                                <span style={spanStyle}>{slideImage.caption}</span>
                            </div>
                        </div>
                    ))}
                </Slide>
            </div>
            <div className="products-section">
                <div className="container">
                    <h2>Latest Products</h2>
                    <div className="products-grid">
                        {
                            prodsdata.length > 0 ?
                                prodsdata.map((item, index) =>
                                    <div className="product-card" key={index}>
                                        <div className="product-image">
                                            <Link to={`/details?pid=${item._id}`}>
                                                <img title=" " alt=" " src={`upload/${item.picture}`} />
                                            </Link>
                                        </div>
                                        <div className="product-info">
                                            <h3>{item.pname}</h3>
                                            {/* <p>${item.price}</p> */}
                                        </div>
                                    </div>
                                ) : <h2>No products found</h2>
                        }
                    </div>
                </div>
            </div>
        </>
    );
}

export default Home;
