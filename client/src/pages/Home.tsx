import { Link } from 'react-router-dom';
import { ArrowDown, ArrowDownRight, ArrowUpRight, LayoutDashboard, Paperclip } from 'lucide-react';
import Bee from '../components/Bee';
import UploadForm from '../components/UploadForm';
import CodeAccess from '../components/CodeAccess';
import './home.css';

export default function Home() {
    return (
        <div className="handoff-home">
            <a className="handoff-skip" href="#handoff-main">Skip to content</a>
            <header className="handoff-wrap handoff-nav">
                <Link to="/" className="handoff-brand"><Bee size={22} /> Mask Bee</Link>
                <Link to="/dashboard" className="handoff-nav-link"><LayoutDashboard size={15} aria-hidden="true" /> My uploads</Link>
            </header>
            <main className="handoff-wrap" id="handoff-main">
                <section className="handoff-intro" aria-labelledby="handoff-title">
                    <div>
                        <p className="handoff-label">Temporary file sharing</p>
                        <h1 id="handoff-title">Pass the file.</h1>
                        <p className="handoff-lead">Send a file with a short code or QR. Anyone with the code can download it until it expires.</p>
                        <a className="handoff-jump" href="#transfer">Make a transfer <ArrowDown size={17} aria-hidden="true" /></a>
                    </div>
                    <figure className="handoff-tag">
                        <figcaption><span>Example transfer</span><Paperclip size={19} aria-hidden="true" /></figcaption>
                        <div className="handoff-ticket-name">field-notes.pdf</div>
                        <div className="handoff-ticket-code" aria-label="Example code, 7 K M P 4 R">7KMP4R</div>
                        <div className="handoff-ticket-foot"><span>Share by code or QR</span><ArrowDownRight size={19} aria-hidden="true" /></div>
                    </figure>
                </section>
                <section className="handoff-transfer" id="transfer" aria-label="Transfer a file">
                    <div className="handoff-panel">
                        <h2>Send a file</h2>
                        <UploadForm />
                    </div>
                    <div className="handoff-panel">
                        <h2>Pick up a file</h2>
                        <CodeAccess />
                    </div>
                </section>
            </main>
            <footer className="handoff-wrap handoff-foot">
                <span>Mask Bee · Temporary file sharing</span>
                <a href="https://github.com/Jeet1511/FlashFile">Source on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
            </footer>
        </div>
    );
}
