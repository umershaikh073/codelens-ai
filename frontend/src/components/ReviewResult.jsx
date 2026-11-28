import { useState } from "react";
import ReactMarkdown from "react-markdown";

import {
    Sparkles,
    FileSearch,
    LoaderCircle,
    Copy,
    Check
} from "lucide-react";

function CodeBlock({ children }) {

    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {

        const code = String(
            children?.props?.children ?? ""
        ).trimEnd();

        try {

            await navigator.clipboard.writeText(code);

            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);

        } catch {

            alert("Failed to copy code.");

        }
    };

    return (
        <div className="code-block">

            <div className="code-block-header">

                <span>Source Code</span>

                <button
                    className="copy-button"
                    onClick={handleCopy}
                >
                    {copied ? (
                        <>
                            <Check size={15} />
                            Copied!
                        </>
                    ) : (
                        <>
                            <Copy size={15} />
                            Copy Code
                        </>
                    )}
                </button>

            </div>

            <pre>{children}</pre>

        </div>
    );
}

function ReviewResult({ review, loading }) {

    return (
        <div className="result-card">

            <div className="section-header">
                <Sparkles size={22} />
                <h2>AI Code Review</h2>
            </div>

            {loading ? (

                <div className="loading-state">
                    <LoaderCircle
                        size={32}
                        className="spinner"
                    />
                    <h3>Analyzing your code...</h3>
                    <p>Gemini is reviewing your source code.</p>
                </div>

            ) : review ? (

                <div className="review-content">

                    <ReactMarkdown
                        components={{
                            pre: CodeBlock
                        }}
                    >
                        {review.review}
                    </ReactMarkdown>

                </div>

            ) : (

                <div className="empty-state">
                    <FileSearch size={48} />
                    <h3>No review yet</h3>
                    <p>
                        Submit your code to get an AI-powered review.
                    </p>
                </div>

            )}

        </div>
    );
}

export default ReviewResult;