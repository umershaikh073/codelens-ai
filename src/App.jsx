import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import CodeEditor from "./components/CodeEditor";
import ReviewResult from "./components/ReviewResult";
import ReviewHistory from "./components/ReviewHistory";

import {
    createReview,
    getHistory,
    deleteReview
} from "./api/reviewApi";

import "./App.css";

function App() {

    const [review, setReview] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Load previous reviews

    const loadHistory = async () => {

        try {

            const response = await getHistory();

            setHistory(
                [...response].sort((a, b) => b.id - a.id)
            );

        } catch (err) {

            setError("Failed to load review history.");

        }
    };

    useEffect(() => {

        loadHistory();

    }, []);

    // Generate new review

    const handleAnalyze = async (data) => {

        setLoading(true);
        setError("");
        setReview(null);

        try {

            const response = await createReview(data);

            setReview(response);

            setHistory((previous) => [
                response,
                ...previous
            ]);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Something went wrong. Please try again."
            );

        } finally {

            setLoading(false);

        }
    };

    // Select previous review

    const handleSelect = (item) => {

        setReview(item);

    };

    // Delete review

    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this review?"
        );

        if (!confirmed) return;

        setError("");

        try {

            await deleteReview(id);

            setHistory((previous) =>
                previous.filter((item) => item.id !== id)
            );

            setReview((previous) =>
                previous?.id === id ? null : previous
            );

        } catch (err) {

            setError("Failed to delete review.");

        }
    };

    return (
        <div className="app">

            <Navbar />

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            <main className="main-container">

                <CodeEditor
                    onAnalyze={handleAnalyze}
                    loading={loading}
                />

                <ReviewResult
                    review={review}
                    loading={loading}
                />

            </main>

            <ReviewHistory
                history={history}
                onSelect={handleSelect}
                onDelete={handleDelete}
            />

        </div>
    );
}

export default App;