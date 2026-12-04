'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Play, CheckCircle2, FileText } from 'lucide-react';

const MAX_FILE_BYTES = 50 * 1024 * 1024; // 50 MB

export default function PdfImportManager({ topics = [], initialJobs = [], canPublish = false }) {
  const [jobs, setJobs] = useState(initialJobs);
  const [selectedFile, setSelectedFile] = useState(null);
  const [topicId, setTopicId] = useState(topics[0]?.id || '');
  const [noteTitle, setNoteTitle] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [activeJob, setActiveJob] = useState(null);
  const canvasRef = useRef(null);

  const hasSupabaseClient = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  const handleFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf') {
      setStatusMsg('Only PDF files are allowed.');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setStatusMsg('PDF exceeds 50 MB limit.');
      return;
    }
    setSelectedFile(file);
    setNoteTitle(file.name.replace(/\.pdf$/i, ''));
    setStatusMsg('');

    try {
      const pdfjsLib = await import('pdfjs-dist');
      pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      const page = await pdf.getPage(1);
      const viewport = page.getViewport({ scale: 0.65 });
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        await page.render({ canvasContext: ctx, viewport }).promise;
      }
    } catch {
      // Progressive enhancement
    }
  };

  const handleUploadAndExtract = async () => {
    if (!selectedFile) return;
    setBusy(true);

    if (!hasSupabaseClient) {
      setStatusMsg('Extracting PDF pages via Vercel serverless extractor...');
      try {
        const fd = new FormData();
        fd.append('file', selectedFile);
        fd.append('startPage', '1');
        fd.append('batchSize', '8');
        const res = await fetch('/api/admin/pdf-extract', { method: 'POST', body: fd });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Extraction failed');
        setJobs((prev) => [data.job, ...prev]);
        setActiveJob(data.job);
        setStatusMsg(`Extracted ${data.job.processed_pages} of ${data.job.total_pages} pages.`);
      } catch (err) {
        setStatusMsg(`Error: ${err.message}`);
      } finally {
        setBusy(false);
      }
      return;
    }

    setStatusMsg('Uploading PDF directly to private Supabase Storage...');
    try {
      const { createClient } = await import('@/lib/supabase/client');
      const supabase = createClient();
      const safeName = `${Date.now()}-${selectedFile.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
      const storagePath = `uploads/${safeName}`;

      const { error: upErr } = await supabase.storage
        .from('lecture-pdfs')
        .upload(storagePath, selectedFile, { contentType: 'application/pdf', upsert: false });

      if (upErr) throw upErr;

      const { data: { user } } = await supabase.auth.getUser();

      const { data: pdfDoc, error: docErr } = await supabase
        .from('pdf_documents')
        .insert({
          title: noteTitle || selectedFile.name,
          original_filename: selectedFile.name,
          storage_bucket: 'lecture-pdfs',
          storage_path: storagePath,
          file_size_bytes: selectedFile.size,
          uploaded_by: user?.id || null,
        })
        .select()
        .single();

      if (docErr) throw docErr;

      const { data: job, error: jobErr } = await supabase
        .from('pdf_import_jobs')
        .insert({
          pdf_document_id: pdfDoc.id,
          target_topic_id: topicId || null,
          status: 'pending',
          created_by: user?.id || null,
        })
        .select('*, pdf_documents(title, original_filename)')
        .single();

      if (jobErr) throw jobErr;

      setJobs((prev) => [job, ...prev]);
      setActiveJob(job);
      await runBoundedExtraction(job.id, 1);
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const runBoundedExtraction = async (jobId, startPage = 1) => {
    setBusy(true);
    setStatusMsg(`Extracting pages starting at page ${startPage}...`);
    try {
      const res = await fetch('/api/admin/pdf-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'extract', jobId, startPage, batchSize: 8 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Extraction failed');

      setActiveJob(data.job);
      setJobs((prev) => prev.map((j) => (j.id === data.job.id ? { ...j, ...data.job } : j)));

      if (data.hasMore) {
        await runBoundedExtraction(jobId, data.nextStartPage);
      } else {
        setStatusMsg(`Extraction complete (${data.job.total_pages} pages). Ready for Admin Review.`);
      }
    } catch (err) {
      setStatusMsg(`Extraction paused/error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handlePublishJob = async () => {
    if (!activeJob) return;
    if (!hasSupabaseClient) {
      setStatusMsg(`Reviewed "${noteTitle}" (${activeJob.extracted_payload?.blocks?.length || 0} blocks).`);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch('/api/admin/pdf-extract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'publish',
          jobId: activeJob.id,
          topicId,
          noteTitle: noteTitle || 'Imported Lecture Notes',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Publish failed');

      setStatusMsg(`Published "${data.note.title}" to live site!`);
    } catch (err) {
      setStatusMsg(`Error: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>1. Upload Lecture PDF</h2>
        <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Upload any PDF to preview page 1 with PDF.js and extract structured blocks in bounded 8-page batches.
        </p>

        <input type="file" accept="application/pdf" onChange={handleFileSelect} className="input" />

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Target Topic</label>
          <select className="select" value={topicId} onChange={(e) => setTopicId(e.target.value)}>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>{t.topic_number ? `${t.topic_number}: ` : ''}{t.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: 'block', fontWeight: 600, marginBottom: '0.3rem', fontSize: '0.88rem' }}>Note Title</label>
          <input type="text" className="input" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="e.g. Topic 1: Units, Movement and Position" />
        </div>

        <button type="button" onClick={handleUploadAndExtract} disabled={!selectedFile || busy} className="btn btn-primary">
          <UploadCloud size={16} /> {busy ? 'Processing...' : 'Extract PDF Text'}
        </button>

        {statusMsg && <p style={{ margin: 0, fontWeight: 600, color: '#0B1E47' }}>{statusMsg}</p>}

        {selectedFile && (
          <div>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>PDF.js Page 1 Preview:</p>
            <canvas ref={canvasRef} style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--radius-sm)', maxWidth: '100%' }} />
          </div>
        )}
      </div>

      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>2. Extraction Jobs &amp; Admin Review</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '240px', overflowY: 'auto' }}>
          {jobs.map((j) => (
            <button
              key={j.id}
              type="button"
              onClick={() => setActiveJob(j)}
              style={{
                textAlign: 'left',
                padding: '0.7rem',
                borderRadius: 'var(--radius-sm)',
                border: activeJob?.id === j.id ? '2px solid #F2A900' : '1px solid var(--border-light)',
                backgroundColor: 'var(--bg-surface-muted)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontWeight: 600 }}>
                  <FileText size={14} /> {j.pdf_documents?.title || 'PDF Import'}
                </span>
                <span className="badge">{j.status} ({j.processed_pages || 0}/{j.total_pages || '?'})</span>
              </div>
            </button>
          ))}
        </div>

        {activeJob && (
          <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem' }}>
              Extracted Preview ({activeJob.extracted_payload?.blocks?.length || 0} blocks)
            </h3>

            {hasSupabaseClient && activeJob.status === 'processing' && (
              <button
                type="button"
                onClick={() => runBoundedExtraction(activeJob.id, (activeJob.processed_pages || 0) + 1)}
                className="btn btn-outline"
                disabled={busy}
                style={{ marginBottom: '0.75rem' }}
              >
                <Play size={14} /> Resume Extraction
              </button>
            )}

            <div style={{ maxHeight: '260px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              {(activeJob.extracted_payload?.blocks || []).slice(0, 20).map((b, idx) => (
                <div key={idx} style={{ padding: '0.5rem 0.7rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', fontSize: '0.85rem' }}>
                  <strong>[{b.block_type} • p.{b.source_page_number}]</strong>{' '}
                  {b.content?.text || b.content?.body || b.content?.title}
                </div>
              ))}
            </div>

            {canPublish && activeJob.status === 'awaiting_review' && (
              <button type="button" onClick={handlePublishJob} disabled={busy} className="btn btn-navy">
                <CheckCircle2 size={16} /> Approve &amp; Mark Ready
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
