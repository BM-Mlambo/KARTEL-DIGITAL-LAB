import "../styles/contact.css"
export default function Contact(){
    return(
        <section id="contact">
            <div className="contact-container">
                <h2>Get in Touch</h2>
                    <p class="lead">We'd love to hear from you. Fill out the form and we'll get back to you shortly.</p>
                    <form>
                         <input type="text" placeholder="your name" />
                         <input type="email" placeholder="your email" />
                         <input type="number" placeholder="your phone number with country code" />
                         <textarea placeholder="your message"></textarea>
                         <button type="submit">Send message</button>
                    </form>
            </div>
        </section>
    )
}