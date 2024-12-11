import { Link } from "react-router-dom";

const products = [
    {
        id: 1,
        name: 'PikaBoard',
        image: 'https://thecoopidea.com/cdn/shop/products/PP-02_20623e0f-406c-4d6e-afea-95da40cc945e.png?v=1666208987&width=800',
        background: 'https://cdn.shopify.com/s/files/1/0253/3294/0882/t/3/assets/mobile_-1-1666212895262.png?v=1666212897',
        description: 'At Imagine Worlds, we bring your favorite Pokémon to life with our exclusive Pikachu Artisan Keyboard...',
        price: '$100.00',
        materials: {
            case: "ABS Plastic with a Pikachu-themed graphic",
            plate: "Aluminum",
            pcb: "High-quality multi-layer PCB"
        },
        keySwitches: {
            type: "Membrane",
            brand: "Pikachu-themed Membrane Switches",
            actuationForce: "55g",
            travelDistance: "3mm"
        },
        keyCaps: {
            material: "Double-shot PBT",
            profile: "OEM Profile",
            design: "Pikachu-themed legends with yellow and black color scheme"
        },
        connectionType: {
            primary: "USB Type-C (detachable cable)",
            secondary: "Bluetooth 5.0",
            battery: "3000mAh rechargeable lithium-ion"
        },
        additionalFeatures: {
            rgbLighting: "None",
            software: "Compatible with Pikachu Keyboard Manager Software for macros and lighting effects",
            extra: "Comes with a Pikachu figurine keycap puller"
        }
    },
    
    {
        id: 4,
        name: 'Zeno-board',
        image: 'https://www.pngmart.com/files/16/Light-Gaming-Keyboard-Transparent-Background.png',
        background: 'https://wallpaperaccess.com/full/2602747.jpg',
        description: 'Harness the power of the Omni-King with the Zeno-board. This keyboard embodies supreme energy, perfect for gamers and creators looking for unparalleled control.',
        price: '$120.00',
        materials: {
            case: "ABS Plastic with a cosmic-themed design",
            plate: "Aluminum",
            pcb: "High-performance multi-layer PCB"
        },
        keySwitches: {
            type: "Mechanical",
            brand: "Supreme Linear Switches",
            actuationForce: "65g",
            travelDistance: "4mm"
        },
        keyCaps: {
            material: "Double-shot PBT",
            profile: "OEM Profile",
            design: "Cosmic symbols with blue and gold color scheme"
        },
        connectionType: {
            primary: "USB Type-C (detachable cable)",
            secondary: "Bluetooth 5.0",
            battery: "4000mAh rechargeable lithium-ion"
        },
        additionalFeatures: {
            rgbLighting: "Galaxy-inspired RGB backlighting",
            software: "ZenoBoard Config Manager for macros and lighting effects",
            extra: "Comes with an exclusive Omni-King keycap"
        }
    },
    
];


const reviews = [
    {
        id: 1,
        type: "client", // client or employee
        Name: "Kaneki Ken",
        Item: "PikaBoard",
        Review: "The products are really good.",
        Rating: 5,
        Date: "2024-12-01",
    },
    {
        id: 2,
        type: "employee",
        Name: "Touka Kirishima",
        Item: "",
        Review: "Working here has been a fulfilling experience!",
        Rating: 4,
        Date: "2024-11-25",
    },
    {
        id: 3,
        type: "client",
        Name: "Eto Yoshimura",
        Item: "Zeno-board",
        Review: "Excellent craftsmanship and quality.",
        Rating: 5,
        Date: "2024-10-30",
    },
    {
        id: 4,
        type: "employee",
        Name: "Zoro Roronoa",
        Item: "",
        Review: "Where am I?",
        Rating: 5,
        Date: "2024-11-25",
    },
];

function findProductByName(name) {
    return products.find(product => product.name === name);
}

export default function Showcase() {
    // Separate client and employee reviews
    const clientReviews = reviews.filter((review) => review.type === "client");
    const employeeReviews = reviews.filter((review) => review.type === "employee");

    return (
        <div className="showcase-container dark-theme">
            <h1 className="showcase-title">Showcase</h1>
            
            <section className="review-section">
                <h2 className="section-title2">Client Reviews</h2>
                {clientReviews.length > 0 ? (
                    clientReviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))
                ) : (
                    <p className="no-reviews">No client reviews available.</p>
                )}
            </section>

            <section className="review-section">
                <h2 className="section-title2">Employee Testimonials</h2>
                {employeeReviews.length > 0 ? (
                    employeeReviews.map((review) => (
                        <ReviewCard key={review.id} review={review} />
                    ))
                ) : (
                    <p className="no-reviews">No employee testimonials available.</p>
                )}
            </section>
        </div>
    );
}

// Component for individual review cards
function ReviewCard({ review }) {
    const { Name, Item, Review, Rating, Date } = review;
    const product = Item ? findProductByName(Item) : null;

    return (
        <div className="review-card dark-card">
            <img
                className="profile-pic"
                src="http://www.pngall.com/wp-content/uploads/5/Profile-PNG-File.png"
                alt="Profile"
            />
            <h3 className="reviewer-name">{Name || "Anonymous"}</h3>
            {Item && product && (
                <p className="item-purchased">
                    Purchased Item: <Link className="prodName" to={`/products/${product.id}`} state={{ product }}>{Item}</Link>
                </p>
            )}
            <p className="review-text">{Review}</p>
            <p className="rating">Rating: {"⭐".repeat(Rating)}</p>
            <p className="review-date">{Date}</p>
        </div>
    );
}
