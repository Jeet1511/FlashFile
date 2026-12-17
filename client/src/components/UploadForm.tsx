import { useRef, useState, type DragEvent } from 'react';
import { CheckCircle, Copy, Loader, Upload } from 'lucide-react';
import { uploadFile } from '../api';
import QRView from './QRView';

type UploadResult = {
    originalName: string;
    code: string;
    qrCode: string;
    expiresAt: string;
};

export default function UploadForm() {
    const input = useRef<HTMLInputElement>(null);
    const pending = useRef(false);
    const [dragging, setDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState<UploadResult | null>(null);
    const [error, setError] = useState('');
    const [copyStatus, setCopyStatus] = useState('');

    async function send(file?: File) {
        if (!file || pending.current) return;
        pending.current = true;
        setUploading(true);
        setError('');
        try {
            const data = await uploadFile(file);
            setResult(data.file);
        } catch (failure) {
            setError(failure instanceof Error ? failure.message : 'Upload failed.');
        } finally {
            pending.current = false;
            setUploading(false);
        }
    }

    function handleDrop(event: DragEvent) {
        event.preventDefault();
        setDragging(false);
        void send(event.dataTransfer.files[0]);
    }

    async function copyCode(code: string) {
        try {
            await navigator.clipboard.writeText(code);
            setCopyStatus('Code copied.');
        } catch {
            setCopyStatus('Select the code above to copy it.');
        }
    }

    if (result) {
        return (
            <div className="upload-result">
                <div className="result-header" role="status"><CheckCircle size={25} aria-hidden="true" /><h3>File ready to share</h3></div>
                <p className="handoff-file-meta">{result.originalName}<br />Available until {new Date(result.expiresAt).toLocaleString()}.</p>
                <div className="access-code-display">
                    <span className="code-label">Access code</span>
                    <div className="code-value-large">{result.code}</div>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => void copyCode(result.code)}><Copy size={14} aria-hidden="true" /> Copy code</button>
                    <span role="status">{copyStatus}</span>
                </div>
                <QRView qrCode={result.qrCode} code={result.code} />
                <button type="button" className="btn btn-primary" onClick={() => { setCopyStatus(''); setResult(null); }}>Upload another file</button>
            </div>
        );
    }

    return (
        <div className="upload-form">
            <input ref={input} type="file" aria-label="File to upload" hidden onChange={event => {
                void send(event.currentTarget.files?.[0]);
                event.currentTarget.value = '';
            }} />
            <div className={`drop-zone ${dragging ? 'dragging' : ''}`}
                onDrop={handleDrop} onDragOver={event => { event.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}>
                {uploading ? (
                    <div className="upload-progress" role="status"><Loader size={28} className="icon-spin" aria-hidden="true" /><p>Uploading file…</p></div>
                ) : (
                    <button type="button" className="handoff-browse" onClick={() => input.current?.click()}>
                        <Upload size={28} aria-hidden="true" /><strong>Choose a file</strong><span>Or drag a file here</span>
                    </button>
                )}
            </div>
            {error && <p className="error-message" role="alert">{error}</p>}
        </div>
    );
}
