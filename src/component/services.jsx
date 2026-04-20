import "../styles/services.css"
import { PiAirplayDuotone } from "react-icons/pi";
import { FaCode } from "react-icons/fa";
import { FiMap } from "react-icons/fi";
import { FiLayers } from "react-icons/fi";
export default function Services(){
    return(
        <section id="services">
            <div className="container">
                <div className="services-image">
                    <img src="https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjB8fHRlY2glMjB0ZWFtJTIwd29ya2luZ3xlbnwwfHwwfHx8MA%3D%3D" alt="team working" />

                </div>
                <div className="services-content">
                    <h2>Our Services</h2>
                    <div className="services-card">
                        <PiAirplayDuotone className="icon" />
                        <h3>Brand & Strategy</h3>
                        <p>Positioning, messaging and visual identity tailored to your business goals.</p>
                    
                    
                
            </div>
            <div className="services-card">
                <FaCode className="icon" />
                <h3>Web Development</h3>
                <p>Responsive websites and modern web apps built to your requirements.</p>
            </div>
            <div className="services-card">
                <FiMap className="icon" />
                <h3>Support & Maintenance</h3>
                <p>We provide Updates, security and iterative improvements to keep products reliable.</p>
            </div>
            <div className="services-card">
                <FiLayers className="icon" />
                <h3>Marketing & Growth</h3>
                <p>SEO, paid media, content and campaign assets that drive traffic and sales.</p>
            </div>
                </div>
            </div>
        </section>
    )
}