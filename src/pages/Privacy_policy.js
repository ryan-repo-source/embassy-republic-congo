import React from 'react'
import { Link } from 'react-router-dom'

export default function Privacy_policy() {
    return (
        <div>
            <section className="innerPagebanner">
                <div className="container">
                    <div className="wraper">
                        <div className="row">
                            <div className="content">
                                <h1>Privacy Policy</h1>
                                <ul>
                                    <li><Link to="/">Home</Link></li>
                                    <li><span>-</span></li>
                                    <li><Link to="/contact">Privacy Policy</Link></li>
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
                        <h2>Privacy Policy</h2>
                        <p className="paratext">The Embassy of the Republic of Congo in the United Kingdom ("we," "us," "our") is committed to protecting the privacy of our website users ("you," "your"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this policy carefully to understand our practices regarding your personal data.</p>

                        <p className="MsoNormal">The Embassy of the Republic of Congo in the United Kingdom
("we," "us," "our") is committed to protecting
the privacy of our website users ("you," "your"). This
Privacy Policy explains how we collect, use, disclose, and safeguard your
information when you visit our website. Please read this policy carefully to
understand our practices regarding your personal data.</p>

<p className="MsoNormal"><b>1. Information We Collect</b></p>

<p className="MsoNormal">We collect various types of information, including:</p>

<ul type="disc">
 <li className="MsoNormal"><b>Personal
     Information</b>: When you contact us or use our consular services online,
     we may collect personal information, such as your name, email address,
     phone number, passport details, and any other information necessary to
     assist you.</li>
 <li className="MsoNormal"><b>Technical
     Data</b>: We may collect information about your device and browsing
     actions, including IP address, browser type, operating system, and pages
     visited. This information is collected through cookies and other tracking
     technologies (see our <b>Cookie Policy</b> for details).</li>
</ul>

<p className="MsoNormal"><b>2. How We Use Your Information</b></p>

<p className="MsoNormal">Your information is used to:</p>

<ul type="disc">
 <li className="MsoNormal">Provide,
     operate, and maintain our website and services.</li>
 <li className="MsoNormal">Respond
     to your requests, applications, and queries.</li>
 <li className="MsoNormal">Improve
     our website and enhance user experience.</li>
 <li className="MsoNormal">Conduct
     analysis for internal purposes, such as data analytics and research.</li>
</ul>

<p className="MsoNormal"><b>3. Disclosure of Your Information</b></p>

<p className="MsoNormal">We may share your information in the following situations:</p>

<ul type="disc">
 <li className="MsoNormal"><b>With
     Service Providers</b>: We may share your data with third-party service
     providers that assist us in managing the website and delivering services,
     under strict confidentiality agreements.</li>
 <li className="MsoNormal"><b>For
     Legal Purposes</b>: We may disclose your information if required by law or
     if we believe such action is necessary to protect our rights, investigate
     fraud, or respond to a government request.</li>
</ul>

<p className="MsoNormal"><b>4. Data Security</b></p>

<p className="MsoNormal">We implement security measures to protect your information
against unauthorised access, alteration, and disclosure. However, please
understand that no data transmission over the internet is entirely secure.
While we strive to use acceptable methods to protect your information, we
cannot guarantee absolute security.</p>

<p className="MsoNormal"><b>5. Third-Party Links</b></p>

<p className="MsoNormal">Our website may contain links to third-party sites. This
Privacy Policy does not apply to these external websites. We encourage you to
read the privacy policies of any website you visit through our links.</p>

<p className="MsoNormal"><b>6. Your Rights</b></p>

<p className="MsoNormal">Depending on your location, you may have the following
rights concerning your personal data:</p>

<ul type="disc">
 <li className="MsoNormal"><b>Access</b>:
     Request access to the personal data we hold about you.</li>
 <li className="MsoNormal"><b>Correction</b>:
     Request correction of inaccurate or incomplete data.</li>
 <li className="MsoNormal"><b>Deletion</b>:
     Request deletion of your personal data under certain circumstances.</li>
 <li className="MsoNormal"><b>Objection</b>:
     Object to processing your data for specific purposes.</li>
</ul>

<p className="MsoNormal">To exercise any of these rights, please contact us using the
details provided below.</p>

<p className="MsoNormal"><b>7. Changes to This Privacy Policy</b></p>

<p className="MsoNormal">We may update this Privacy Policy from time to time. Changes
will be posted on this page with a "Last Updated" date at the top.
Please review this page periodically to stay informed of any updates.</p>

<p className="MsoNormal"><b>8. Contact Us</b></p>

<p className="MsoNormal">If you have any questions about this Privacy Policy or wish
to exercise your rights, please contact us:</p>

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
