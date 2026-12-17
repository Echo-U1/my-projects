import React, { useState } from "react";

export default function Reviews() {
    const [reviews, setReviews] = useState([]);

    function AddGameReview() {
        let review = {
            date: new Date().getFullYear() + "/" + (new Date().getMonth() + 1) + "/" + new Date().getDate(),
            title: document.getElementById("title").value,
            content: document.getElementById("content").value,
            rating: document.getElementById("rating").value 
        };


        if (!review.rating || isNaN(review.rating) || review.rating < 1 || review.rating > 5) {
            alert("Please enter a valid rating between 1 and 5.");
            return;
        }

        setReviews(r => [...r, review]);
        document.getElementById("title").value = "";
        document.getElementById("content").value = "";
        document.getElementById("rating").value = ""; 
    }

    const renderReviews = () => {
        return reviews.map((review, index) => (
            <div key={index} className="review">
                <h2>{review.title}</h2>
                <h3>{review.date}</h3>
                <p>{review.content}</p>
                <p>Rating: {review.rating} / 5</p>
            </div>
        ));
    };

    return (
        <div className="review-panel">
            <h1 className="title">REVIEW PANEL</h1>
            <hr />
            <h4>Reviews:</h4>
            Game: <input type="text" name="title" id="title" className="input" />
            <br />
            Content:
            <br />
            <textarea name="content" id="content" className="textarea" cols="50" rows="10"></textarea>
            <br />
            Rating (1-5):
            <input type="text" name="rating" id="rating" className="input" />
            <br />
            <button type="submit" className="submit-btn" onClick={AddGameReview}>Submit</button>

            <br />
            <h4>Review History:</h4>
            {renderReviews()} 
        </div>
    );
}
