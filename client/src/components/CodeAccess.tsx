import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function CodeAccess() {
    const [code, setCode] = useState('');
    const navigate = useNavigate();
    const valid = /^[A-Za-z0-9]{6}$/.test(code);

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (valid) navigate(`/file/${code}`);
    }

    return (
        <div className="code-access">
            <form onSubmit={submit} className="code-form">
                <label htmlFor="access-code">Six-character access code</label>
                <input
                    id="access-code"
                    type="text"
                    value={code}
                    onChange={event => setCode(event.target.value.replace(/[^A-Za-z0-9]/g, '').slice(0, 6))}
                    placeholder="Example: 7KmP4r"
                    className="code-input"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                />
                <button type="submit" className="btn btn-accent" disabled={!valid}>
                    Open file <ArrowRight size={16} aria-hidden="true" />
                </button>
                <p className="handoff-code-hint">Codes are case-sensitive. You can also scan the sender’s QR.</p>
            </form>
        </div>
    );
}
