import './FeedBack.css'

import React, { useState } from "react";

function FeedbackForm() {
    const [message, setMessage] = useState("");
    const [feedbackList, setFeedbackList] = useState([]);


    const submitFeedback = (e) => {
        e.preventDefault();

        if (message.trim() === "") {
            alert("Feedback cannot be empty");
            return;
        }

        setFeedbackList([...feedbackList, message]);

        setMessage("");
    };

    return (
        <div className="app">
            <div className="feedback-card">
                <h1>Feedback Form</h1>

                <form onSubmit={submitFeedback}>
                    <textarea className="feedback-input" placeholder="Write your feedback..." value={message} onChange={(e) => setMessage(e.target.value)} />
                    <button className="submit-btn" type="submit"> Submit </button>
                </form>

                <div className="feedback-display">
                    <h2>User Feedback</h2>

                    {feedbackList.length === 0 ? (
                        <p>No feedback available</p>
                    ) : (
                        feedbackList.map((item, index) => (
                            <div className="feedback-item" key={index}>
                                {item}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}

export default FeedbackForm;