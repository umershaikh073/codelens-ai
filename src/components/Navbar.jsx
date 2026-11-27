import { CodeXml, Sparkles } from "lucide-react";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="navbar-brand">

                <CodeXml size={32} />

                <div>
                    <h1>CodeLens AI</h1>
                    <p>AI-Powered Code Reviewer</p>
                </div>

            </div>

            <div className="navbar-badge">
                <Sparkles size={16} />
                <span>Powered by Gemini</span>
            </div>

        </nav>
    );
}

export default Navbar;