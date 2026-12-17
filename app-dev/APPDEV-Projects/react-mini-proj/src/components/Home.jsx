import { Link } from "react-router-dom"; // Import Link from react-router-dom

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <section className="hero">
                <h1 className="hero-title">Welcome to Imagine Worlds</h1>
                <p className="hero-subtitle">Enhancing Typing and Gaming Experiences with Precision and Innovation</p>
                <p className="hero-description">
                    At Imagine Worlds, we are passionate about creating, designing, and selling both artisan and regular mechanical keyboards.
                    Our products are meticulously crafted to meet the highest standards of functionality and durability. Whether you’re an everyday office worker
                    or a passionate PC enthusiast, we have a keyboard for you.
                </p>
                <Link to="/products"> {/* Link to Products page */}
                    <button className="hero-button">Explore Our Products</button>
                </Link>
            </section>

            {/* About Us Section */}
            <section className="about-us">
                <h2 className="section-title">About Us</h2>
                <p className="section-text">
                    Our mechanical keyboards are designed for those who appreciate both form and function. Crafted with precision, each keyboard is tailored to offer a unique
                    experience, whether you’re working for hours or gaming for fun. At Imagine Worlds, we understand that every user has distinct preferences, and we pride ourselves on
                    delivering exceptional quality and innovation in every product we offer.
                </p>
            </section>

            {/* Key Features Section */}
            <section className="key-features">
                <h2 className="section-title">Why Choose Imagine Worlds?</h2>
                <div className="features-container">
                    <div className="feature">
                        <h3>Ergonomic Design</h3>
                        <p>Comfortable and stylish keyboards designed to keep you typing and gaming for hours without discomfort.</p>
                    </div>
                    <div className="feature">
                        <h3>Customizable Options</h3>
                        <p>From colors to key switches, personalize your keyboard to suit your unique style and preferences.</p>
                    </div>
                    <div className="feature">
                        <h3>Durability</h3>
                        <p>Our keyboards are built to last, with high-quality materials that withstand daily use and intense gaming sessions.</p>
                    </div>
                </div>
            </section>

            {/* Call to Action Section */}
            <section className="cta">
                <h2 className="cta-title">Ready to Experience the Future of Keyboards?</h2>
                <p className="cta-text">Discover our full range of mechanical keyboards, perfect for both everyday use and gaming enthusiasts alike.</p>
                <Link to="/products"> {/* Link to Products page */}
                    <button className="cta-button">Shop Now</button>
                </Link>
            </section>

            {/* Tagline Section */}
            <section className="tagline-section">
                <p className="tagline">"Imagine Worlds: Where Innovation Meets Your Fingertips"</p>
            </section>
        </>
    );
}
