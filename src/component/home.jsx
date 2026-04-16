import"../styles/home.css"




export default function Home(){
    return(
        <section id="home">
            <div className="home-content">
                <h1>Building Creative Systems <span>That Drive Business</span> </h1>
                <p>Strategic branding, web design and marketing assets — crafted to boost engagement, trust and sales.</p>
                <div className="buttons">
                    <button className="primary-btn"> Get Started</button>
                     <button className="secondary-btn">Learn more</button>

                </div>

            </div>
            <div className="home-image">
                <img src="https://plus.unsplash.com/premium_photo-1663040543387-cb7c78c4f012?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE3fHx0ZWNofGVufDB8fDB8fHww"alt="img" />

            </div>
            

        </section>
    )
}