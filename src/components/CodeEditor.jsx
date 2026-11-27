import { useState } from "react";
import { CodeXml, Sparkles, LoaderCircle, Eraser } from "lucide-react";

function CodeEditor({ onAnalyze, loading }) {

    const [language, setLanguage] = useState("Java");
    const [sourceCode, setSourceCode] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!sourceCode.trim() || loading) return;

        onAnalyze({
            language,
            sourceCode
        });
    };

    return (
        <div className="editor-card">

            <div className="section-header">
                <CodeXml size={22} />
                <h2>Source Code</h2>
            </div>

            <form onSubmit={handleSubmit}>

                <label>Programming Language</label>

                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                >
                    <option>Java</option>
                    <option>Python</option>
                    <option>JavaScript</option>
                    <option>TypeScript</option>
                    <option>C</option>
                    <option>C++</option>
                    <option>C#</option>
                    <option>SQL</option>
                    <option>Go</option>
                    <option>PHP</option>
                    <option>Other</option>
                </select>

                <label>Your Code</label>

                <textarea
            
                    placeholder="Paste your source code here..."
                    value={sourceCode}
                    onChange={(e) => setSourceCode(e.target.value)}
                    spellCheck={false}
                    rows={15}
                    maxLength={10000}
                />

                <div className="editor-footer">

    <button
        type="button"
        className="clear-button"
        onClick={() => setSourceCode("")}
        disabled={loading || !sourceCode}
    >
        <Eraser size={15} />
        Clear Code
    </button>

    <span>{sourceCode.length} / 10000 characters</span>

</div>

                <button
                    type="submit"
                    className="analyze-button"
                    disabled={loading || !sourceCode.trim()}
                >
                    {loading ? (
                        <>
                            <LoaderCircle size={18} className="spinner" />
                            Analyzing...
                        </>
                    ) : (
                        <>
                            <Sparkles size={18} />
                            Analyze Code
                        </>
                    )}
                </button>

            </form>

        </div>
    );
}

export default CodeEditor;