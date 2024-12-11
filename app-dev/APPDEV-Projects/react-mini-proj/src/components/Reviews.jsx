import { useState } from "react";
import './review.css'

export default function ReviewPage() {
    // State for product reviews and company reviews
    const [productReview, setProductReview] = useState("");
    const [companyReview, setCompanyReview] = useState("");
    const [reviews, setReviews] = useState([]);
    const [companyReviews, setCompanyReviews] = useState([]);

    // Handle product review submission
    const handleProductReviewSubmit = (e) => {
        e.preventDefault();
        if (productReview.trim()) {
            setReviews([...reviews, productReview]);
            setProductReview(""); // Clear input after submitting
        }
    };

    // Handle company review submission
    const handleCompanyReviewSubmit = (e) => {
        e.preventDefault();
        if (companyReview.trim()) {
            setCompanyReviews([...companyReviews, companyReview]);
            setCompanyReview(""); // Clear input after submitting
        }
    };

    return (
        <div className="review-page">
            <h1>Write a Review</h1>

            {/* Product Review Section */}
            <section>
                <h2>Product Review</h2>
                <form onSubmit={handleProductReviewSubmit}>
                    <textarea
                        value={productReview}
                        onChange={(e) => setProductReview(e.target.value)}
                        placeholder="Write your review for the product here..."
                        rows="4"
                        cols="50"
                    />
                    <br />
                    <button type="submit">Submit Product Review</button>
                </form>

                <h3>Product Reviews:</h3>
                <ul className="review-list">
                    {reviews.map((review, index) => (
                        <li key={index}>{review}</li>
                    ))}
                </ul>
            </section>

            {/* Company Review Section */}
            <section>
                <h2>Company Review</h2>
                <form onSubmit={handleCompanyReviewSubmit}>
                    <textarea
                        value={companyReview}
                        onChange={(e) => setCompanyReview(e.target.value)}
                        placeholder="Write your review for the company here..."
                        rows="4"
                        cols="50"
                    />
                    <br />
                    <button type="submit">Submit Company Review</button>
                </form>

                <h3>Company Reviews:</h3>
                <ul className="review-list">
                    {companyReviews.map((review, index) => (
                        <li key={index}>{review}</li>
                    ))}
                </ul>
            </section>
        </div>
    );
}
