import { History, Trash2, CodeXml } from "lucide-react";

function ReviewHistory({ history, onSelect, onDelete }) {

    return (
        <div className="history-card">

            <div className="section-header">
                <History size={22} />
                <h2>Review History</h2>
            </div>

            {history.length === 0 ? (

                <div className="empty-history">
                    <p>No previous reviews found.</p>
                </div>

            ) : (

                <div className="history-list">

                    {history.map((item) => (

                        <div
                            className="history-item"
                            key={item.id}
                        >

                            <CodeXml size={20} />

                            <div
                                className="history-details"
                                onClick={() => onSelect(item)}
                            >

                                <h3>{item.language}</h3>

                                <p>
                                    {item.sourceCode.substring(0, 80)}
                                </p>

                                <small>
                                    {new Date(item.createdAt).toLocaleString()}
                                </small>

                            </div>

                            <button
                                className="delete-button"
                                onClick={() => onDelete(item.id)}
                                title="Delete review"
                                aria-label="Delete review"
                            >
                                <Trash2 size={18} />
                            </button>

                        </div>

                    ))}

                </div>

            )}

        </div>
    );
}

export default ReviewHistory;