import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
    return (
        <div>
            <footer className="footerSec wow fadeInDown">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-4 col-sm-12">
                            <div className="site_des padds">
                                <div className="ft-logo">
                                    <Link to="/">
                                        <img src="./images/logo.png" alt="Embassy Of The Republic OF CONGO " /></Link>
                                </div>
                                <p> The Embassy of the Republic of Congo in the United Kingdom of Great Britain and Northern Ireland is the official diplomatic mission representing the Republic of Congo in London. Our primary role is to enhance and protect the interests of the Congolese government and its citizens in the UK.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-5 col-sm-12">
                            <div className="foot-links padds">
                                <h3>Quick Links</h3>
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/about">About Us</Link></li>
                                    <li><Link to="https://beta.embassyofcongo.co.uk/service/"> Services</Link></li>
                                    <li><Link to="/guidance-advisory"> Guidance/Advisory </Link></li>
                                    <li><Link to="/events">News &amp; Events </Link></li>
                                    <li><Link to="/contact">Contact Us</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-3 col-sm-12">
                            <div className="footer-social padds">
                                <h3>Follow Us</h3>
                                <p>If you want to stay connected with us, follow us on our social media pages </p>
                                <div className="follow">
                                    <ul>
                                        <li>
                                            <Link to="#"><i className="fab fa-facebook-f" aria-hidden="true" /></Link>
                                        </li>
                                        <li>
                                            <Link to="#"><i className="fa fa-linkedin" aria-hidden="true" /></Link>
                                        </li>
                                        <li>
                                            <Link to="#"><i className="fab fa-twitter" aria-hidden="true" /></Link>
                                        </li>
                                        <li>
                                            <Link to="#" tabIndex={0}><i className="fa fa-instagram" aria-hidden="true" /></Link>
                                        </li>
                                    </ul>
                                    <p className="Securelinks"><Link to="/privacy-policy">Privacy Policy</Link> | <Link to="/terms-conditions">Terms & Conditions</Link></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-btm">
                    <div className="container">
                        <div className="row">
                            <div className="col-12 text-center">
                                <div className="copy-txt">
                                    <p>
                                        © 2024
                                        <Link to="/" className="text-light">Embassy Of The Republic Of Congo</Link>,
                                        All Rights Reserved
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    )
}
