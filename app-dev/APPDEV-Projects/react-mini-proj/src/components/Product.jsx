import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function Product() {
    const location = useLocation();
    const product = location.state?.product;

    // Review State
    const [reviews, setReviews] = useState([]);
    const [reviewText, setReviewText] = useState("");
    const [rating, setRating] = useState(0);

    const handleReviewSubmit = (e) => {
        e.preventDefault();
        if (rating && reviewText.trim()) {
            const newReview = {
                rating,
                text: reviewText,
                date: new Date().toLocaleDateString(),
            };
            setReviews([...reviews, newReview]);
            setReviewText("");
            setRating(0);
        }
    };

    if (!product) {
        return <p>Product not found</p>;
    }

    return (
        <div className="product-container">
            <h1 className="productName">{product.name}</h1>
            <div className="productsDiv"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: `linear-gradient(to left, rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 1)), url(${product.background})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                borderRadius: '150px',
                                border: '5px solid #ff9800',
                                height: '300px',
                                margin: '10px',
                            }}
                        >
                                <img className="picture" src={product.image} alt={product.name} />
                        </div>
            <p className="description_prod">{product.description}</p>

            {/* Specifications Section */}
            <div className="product-section">
                <h2>Specifications</h2>
                <ul>
                    <li><strong>Switch Type:</strong> {product.keySwitches.type}</li>
                    <li><strong>Key Layout:</strong> {product.keyLayout || "Full-size (104 keys)"}</li>
                    <li><strong>Backlighting:</strong> {product.additionalFeatures.rgbLighting || "RGB with customizable colors"}</li>
                    <li><strong>Connectivity:</strong> {product.connectionType.primary}</li>
                    <li><strong>Dimensions:</strong> {product.dimensions || "440 mm x 135 mm x 35 mm"}</li>
                    <li><strong>Weight:</strong> {product.weight || "1.2 kg"}</li>
                    <li><strong>Cable Length:</strong> {product.connectionType.cableLength || "1.8 meters"}</li>
                    <li><strong>Additional Features:</strong> {product.additionalFeatures.extra}</li>
                </ul>
            </div>

            {/* In the Box Section */}
            <div className="product-section">
                <h2>In the Box</h2>
                <ul>
                    <li>{product.name} Keyboard</li>
                    <li>USB Cable</li>
                    <li>User Manual</li>
                    <li>Keycap Removal Tool</li>
                    <li>Warranty Card</li>
                </ul>
            </div>

            {/* Key Features Section */}
            <div className="product-section">
                <h2>Key Features</h2>
                <p><strong>Customizable RGB Backlighting:</strong> Personalize the keyboard’s illumination with a wide range of colors and lighting effects.</p>
                <p><strong>Mechanical Switches:</strong> {product.keySwitches.brand} for a smooth, tactile typing experience.</p>
                <p><strong>Programmable Keys:</strong> Assign macros and custom functions to any key with the included software.</p>
                <p><strong>Anti-Ghosting & N-Key Rollover:</strong> Ensure accurate keypress registration during intense gaming sessions.</p>
                <p><strong>Dedicated Media Controls:</strong> Easily control music and videos with dedicated media keys.</p>
            </div>

            {/* Setup Instructions Section */}
            <div className="product-section">
                <hr />
                <h2>Product Manual</h2>

{/* Setup Instructions */}
<h3>Unboxing:</h3>
<ul>
    <li>Carefully remove the keyboard and accessories from the box.</li>
    <li>Inspect the contents to ensure everything is in good condition:</li>
    <ul>
        <li>Keyboard</li>
        <li>USB Cable (for wired connection)</li>
        <li>Keycap Removal Tool</li>
        <li>User Manual</li>
        <li>Warranty Card</li>
    </ul>
    <li>Place the keyboard on a flat surface to prevent any damage.</li>
</ul>

<h3>Connecting the Keyboard:</h3>
<ul>
    <li>Plug the USB cable into an available USB port on your computer.</li>
    <li>The keyboard should be automatically recognized by your operating system, and no additional drivers are required.</li>
    <li>If you are using Bluetooth, press and hold the Bluetooth button on the keyboard to enter pairing mode. Then, select the keyboard from your computer's Bluetooth settings.</li>
    <li>Ensure the keyboard is securely connected to avoid any disconnections during use.</li>
</ul>

<h3>Software Installation (Optional):</h3>
<ul>
    <li>Download the configuration software from the manufacturer's website if you wish to customize key functions, lighting, or macros.</li>
    <li>Install the software by following the on-screen instructions.</li>
    <li>After installation, launch the software and configure the keyboard to your preferences.</li>
    <li>You can create custom profiles for different applications or games, adjust RGB lighting, and map macros to specific keys.</li>
</ul>

<h3>Key Remapping and Macros:</h3>
<ul>
    <li>Once the software is open, navigate to the key remapping section.</li>
    <li>Select the key you want to reassign, and choose the new function from the available options.</li>
    <li>You can also assign macros for advanced functionality, such as executing multiple commands with a single key press.</li>
    <li>After making changes, click "Save" to apply the new configuration to your keyboard.</li>
</ul>

<h3>Firmware Update (Optional):</h3>
<ul>
    <li>Ensure that your keyboard is connected to your computer via USB or Bluetooth.</li>
    <li>Check for any available firmware updates in the configuration software settings.</li>
    <li>If an update is available, follow the on-screen instructions to download and install the update. This will ensure your keyboard has the latest features and bug fixes.</li>
</ul>

<h3>Adjusting RGB Lighting:</h3>
<ul>
    <li>Use the software to customize your keyboard's RGB lighting effects.</li>
    <li>Choose from pre-configured lighting patterns or create your own with custom colors, effects, and transitions.</li>
    <li>Adjust the brightness and speed of the lighting effects to suit your preference.</li>
</ul>

<h3>Cleaning and Maintenance:</h3>
<ul>
    <li>Use the included keycap removal tool to gently remove keycaps for cleaning.</li>
    <li>Wipe the keyboard surface with a soft, damp cloth to remove dust and grime.</li>
    <li>For deeper cleaning, carefully remove the keycaps and use compressed air to blow out any dirt or debris from between the switches.</li>
    <li>Do not use harsh chemicals or abrasive materials that could damage the keyboard’s surface or internal components.</li>
</ul>

<h3>Troubleshooting:</h3>
<ul>
    <li><strong>Keyboard Not Responding:</strong> Ensure the USB connection is secure or try connecting the keyboard to a different USB port. If using Bluetooth, ensure the device is paired correctly.</li>
    <li><strong>Backlighting Not Working:</strong> Check if the backlighting is disabled or set to a minimal brightness level in the software.</li>
    <li><strong>Keys Not Registering:</strong> Ensure the keyboard is clean and that no physical obstructions are affecting the keys. You can test individual keys in the software or in different applications to ensure they are responsive.</li>
    <li><strong>Keyboard Software Not Detecting the Keyboard:</strong> Ensure the correct driver is installed and that your operating system is up to date. Restarting the software or your computer can also help resolve this issue.</li>
</ul>

            </div>

            {/* Review Section */}
            <div className="review-section">
                <h2 className="review" >Customer Reviews</h2>

                {/* Display Existing Reviews */}
                {reviews.length > 0 ? (
                    <ul>
                        {reviews.map((review, index) => (
                            <li key={index} className="reviews">
                                <strong>Rating:</strong> {review.rating} / 5
                                <p>{review.text}</p>
                                <small>{review.date}</small>
                                <hr />
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No reviews yet. Be the first to leave a review!</p>
                )}

                {/* Review Form */}
                <h3 className="review" >Leave a Review</h3>
                <form className="product-form" onSubmit={handleReviewSubmit}>
                    <label>
                        Rating (1-5): 
                        <input
                            type="number"
                            min="1"
                            max="5"
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                            required
                        />
                    </label>
                    <br />
                    <label>
                        Review: 
                        <textarea
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                            placeholder="Write your review here..."
                            required
                        />
                    </label>
                    <br />
                    <button className="prod-btn" type="submit">Submit Review</button>
                </form>
            </div>
        </div>
    );
}
