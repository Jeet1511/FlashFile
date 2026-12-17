import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  FolderClock,
  Github,
} from 'lucide-react';
import Bee from '../components/Bee';
import UploadForm from '../components/UploadForm';
import CodeAccess from '../components/CodeAccess';
import './home.css';

export default function Home() {
  const [receiving, setReceiving] = useState(false);
  return (
    <div className="hive" data-mode={receiving ? 'receive' : 'send'}>
      <header>
        <Link to="/" className="hive-mark">
          <Bee size={30} />
          Mask Bee
        </Link>
        <Link to="/dashboard">
          <FolderClock size={19} />
          My uploads
        </Link>
      </header>
      <main>
        <h1>
          Share a file in <em>one buzz.</em>
        </h1>
        <p>Send a file with a short code or QR. No account needed.</p>
        <section className="dispatch" aria-label="File transfer">
          <div className="flight" aria-hidden="true">
            <img src="/courier.webp" alt="" width="300" height="300" />
          </div>
          <div className="switcher" role="group" aria-label="Transfer mode">
            <button
              type="button"
              aria-pressed={!receiving}
              onClick={() => setReceiving(false)}
            >
              <ArrowUpFromLine size={18} />
              Send
            </button>
            <button
              type="button"
              aria-pressed={receiving}
              onClick={() => setReceiving(true)}
            >
              <ArrowDownToLine size={18} />
              Receive
            </button>
          </div>
          <div className="transfer" hidden={receiving}>
            <UploadForm />
          </div>
          <div className="transfer" hidden={!receiving}>
            <CodeAccess />
          </div>
        </section>
        <p className="access-note">
          Anyone with the code can download the file until it expires.
        </p>
      </main>
      <footer>
        <a href="https://github.com/Jeet1511/FlashFile">
          <Github size={16} /> GitHub
        </a>
      </footer>
    </div>
  );
}
