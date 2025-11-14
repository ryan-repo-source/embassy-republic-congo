import React from 'react'
import { Link } from 'react-router-dom'

export default function Terms_conditions() {
    return (
        <div>
            <section className="innerPagebanner">
                <div className="container">
                    <div className="wraper">
                        <div className="row">
                            <div className="content">
                                <h1>Terms and Conditions</h1>
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><span>-</span></li>
                                    <li><Link to="/contact">Terms & Conditions</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="ss-buts" id="innerPage">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-12 colLeft">
                            <div className="content">
                                <h4><span>Strengthening Bilateral <br />
                                    Relations and Serving Our Citizens</span>
                                </h4>
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum.</p>
                            </div>
                        </div>
                        <div className="col-lg-2 col-12 slidbuts"> </div>
                        <div className="col-lg-6 col-12 colRight">
                            <ul className="social">
                                <li>
                                    <Link to="#" tabIndex={0}><i className="fa fa-linkedin" aria-hidden="true" /></Link>
                                </li>
                                <li>
                                    <Link to="#" tabIndex={0}><i className="fa fa-twitter" aria-hidden="true" /></Link>
                                </li>
                                <li>
                                    <Link to="#" tabIndex={0}><i className="fa fa-instagram" aria-hidden="true" /></Link>
                                </li>
                                <li>
                                    <Link to="#" tabIndex={0}><i className="fa fa-facebook" aria-hidden="true" /></Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <section className="bookapp">
                <div className="container">
                    <div className="headtetxt  pb-4 ">
                        <h2>Terms & Conditions</h2>
                        <p className="MsoNormal">These Terms and Conditions govern your use of the Embassy of
the Republic of Congo’s website ("we," "us,"
"our"). By accessing or using our website, you agree to comply with
these Terms. If you do not agree, please refrain from using our website.</p>

<p className="MsoNormal"><b>1. Use of Our Website</b></p>

<p className="MsoNormal">You agree to use this website only for lawful purposes and
in compliance with all applicable laws. You must not:</p>

<ul type="disc">
 <li className="MsoNormal">Use
     our site in any way that could damage, disable, overburden, or impair our
     server or the networks connected to our server.</li>
 <li className="MsoNormal">Attempt
     to gain unauthorised access to any portion of the website, other user
     accounts, or any other systems or networks connected to our server.</li>
 <li className="MsoNormal">Use
     our content or materials for commercial purposes without our explicit
     permission.</li>
</ul>

<p className="MsoNormal"><b>2. Intellectual Property</b></p>

<p className="MsoNormal">All content on this website, including text, graphics,
logos, images, and software, is the property of the Embassy of the Republic of
Congo or its licensors and is protected by copyright, trademark, and other
intellectual property laws. Unauthorized reproduction, distribution, or
modification of this content is prohibited.</p>

<p className="MsoNormal"><b>3. External Links</b></p>

<p className="MsoNormal">Our website may contain links to third-party websites. These
links are provided for your convenience and do not signify endorsement of the
content or privacy practices of such sites. We are not responsible for the
content or accuracy of information on these external websites.</p>

<p className="MsoNormal"><b>4. Limitation of Liability</b></p>

<p className="MsoNormal">To the maximum extent permitted by law, the Embassy of the
Republic of Congo and its staff shall not be liable for any direct, indirect,
incidental, or consequential damages arising from your use or inability to use
the website or its content. This limitation includes damages for errors,
omissions, or inaccuracies in content.</p>

<p className="MsoNormal"><b>5. Disclaimer of Warranties</b></p>

<p className="MsoNormal">Our website is provided "as is," without
warranties of any kind, either express or implied. We do not warrant that the
website will be uninterrupted, error-free, or free from viruses or other
harmful components. You assume total responsibility for your use of the website
and any linked sites.</p>

<p className="MsoNormal"><b>6. Indemnification</b></p>

<p className="MsoNormal">You agree to indemnify and hold harmless the Embassy of the
Republic of Congo, its employees, agents, and affiliates from any claims,
liabilities, damages, or expenses (including legal fees) arising out of your
use of the website, your violation of these Terms, or your violation of any
rights of a third party.</p>

<p className="MsoNormal"><b>7. Changes to Terms</b></p>

<p className="MsoNormal">We reserve the right to modify these Terms at any time.
Changes will be posted on this page with a "Last Updated" date. Your
continued use of the website following any changes constitutes acceptance of
those changes.</p>

<p className="MsoNormal"><b>8. Governing Law</b></p>

<p className="MsoNormal">These Terms and Conditions are governed by the laws of the
United Kingdom. Any disputes arising out of or related to your use of the
website shall be resolved under the jurisdiction of the courts in the United
Kingdom.</p>

<p className="MsoNormal"><b>9. Contact Us</b></p>

<p className="MsoNormal">For any questions about these Terms and Conditions, please
contact us:</p>

<p className="MsoNormal"><b>Embassy of the Republic of Congo in the United Kingdom</b><br/>
Address: <span>293 DOLOR STREET
TREVOSE PA 29873 LOREMIPUSM</span><br/>
Email: <span>example@gmai.com<br/>
</span>Phone: <span>(00) 123 456 7890</span></p>
                    </div>
                </div>
            </section>
        </div>

    )
}
