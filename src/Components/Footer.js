function Footer() {
    return (
        <>
            <div className="footer-grid">
                <div className="container">
                    <div className="footer-column">
                        <h3>Categories</h3>
                        <ul className="categories">
                            <li><a href="#">Men</a></li>
                            <li><a href="#">Women</a></li>
                            <li><a href="#">Kids</a></li>
                            <li><a href="#">Formal</a></li>
                            <li><a href="#">Casuals</a></li>
                            <li><a href="#">Sports</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Short links</h3>
                        <ul className="short-links">
                            <li><a href="#">Contact us</a></li>
                            <li><a href="#">Support</a></li>
                            <li><a href="#">Delivery</a></li>
                            <li><a href="#">Return Policy</a></li>
                            <li><a href="#">Terms & conditions</a></li>
                            <li><a href="#">Sitemap</a></li>
                        </ul>
                    </div>
                    <div className="footer-column">
                        <h3>Social</h3>
                        <ul className="social">
                            <li><a href="https://www.facebook.com/YourProfile" className="fb">Facebook</a></li>
                            <li><a href="https://www.twitter.com/YourProfile" className="twt">Twitter</a></li>
                            <li><a href="https://plus.google.com/YourProfile" className="gpls">Google+</a></li>
                            <li><a href="https://www.instagram.com" className="insta">Instagram</a></li>
                        </ul>
                    </div>
                    {/* <div className="footer-column logo-column">
                        <div className="bt-logo">
                            <div className="logo">
                                <a href="/" className="ft-log">SHOE PLANET</a>
                            </div>
                        </div>
                    </div> */}
                </div>
                <div className="copy-rt">
                    <div className="container">
                        <p>&copy; 2024 SHOE PLANET. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Footer;
