import './ContactUs.css';  // Link to custom CSS file

function ContactUs() {
    return (
        <div className="contact-us-section">
            <div className="container">
                <h2 className="section-title">Get In Touch With Us</h2>
                <p className="section-description">
                    We would love to hear from you! Whether you have a question, feedback, or need assistance,
                    feel free to reach out to us through any of the following methods:
                </p> 

                <div className="contact-details">
                    <div className="contact-item">
                        <div className="icon-container">
                            <i className="fa fa-phone"></i>
                        </div>
                        <h3>Phone</h3>
                        <p><a href="tel:7814752729">7814752729</a></p>
                    </div>
                    <div className="contact-item">
                        <div className="icon-container">
                            <i className="fa fa-envelope"></i>
                        </div>
                        <h3>Email</h3>
                        <p><a href="mailto:sharmakanav53@gmail.com">sharmakanav53@gmail.com</a></p>
                    </div>
                    <div className="contact-item">
                        <div className="icon-container">
                            <i className="fa fa-map-marker"></i>
                        </div>
                        <h3>Address</h3>
                        <p>Punjabi University, Patiala</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ContactUs;
