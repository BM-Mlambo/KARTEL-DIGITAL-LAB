import"../styles/about.css"
import { FiEye } from "react-icons/fi";
import { FiClock } from "react-icons/fi";
import { HiBookOpen } from "react-icons/hi";
export default function About(){
    return(
        <section id="about">
            <h2 className="title">About Us</h2>
            <p className="subTitle">At KARTEL DIGITAL LAB we builds creative systems that drive business. 
                We blend strategic branding, web design and marketing assets to boost engagement, trust and sales.</p>
                <div className="about-cards">
                    <div className="card">
                        <FiClock className="icon" />
                        <h3>Our Mission</h3>
                        <p>To deliver high-quality digital solutions 
                            that solve real business problems and create measurable impact.</p>
                    </div>
                    <div className="card">
                        <FiEye className="icon" />
                        <h3>Our Vision</h3>
                        <p>To be a leading creative technology partner known for innovative systems, 
                            reliable execution and lasting client relationships.</p>
                    </div>
                    <div className="card">
                        <HiBookOpen className="icon" />
                        <h3>Our Values</h3>
                        <p>We value measurable impact, craftsmanship, transparent collaboration
                             and continuous curiosity delivering elegant design and reliable code that drives real results.</p>
                    </div>
                </div>
        </section>
    )
}