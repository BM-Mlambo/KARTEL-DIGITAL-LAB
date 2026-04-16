import "../styles/footer.css"
export default function Footer(){
    return(
        <footer id="footer">
            <div className="footer-container">
                <h3>Kartel Digital Lab</h3>
                <p>Building Creative Systems That Drive Business</p>
                <ul className="footer-links">
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contacts</li>

                </ul>
                <p className="copyright">&copy;2026 Kartel Digital Lab- All rights reserved.</p>
            </div>
        </footer>
    )
}