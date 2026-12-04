'use client';

import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/97466485526"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 60,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        backgroundColor: '#16A34A',
        color: '#FFFFFF',
        padding: '0.65rem 1.05rem',
        borderRadius: '999px',
        fontWeight: 700,
        fontSize: '0.88rem',
        boxShadow: '0 6px 20px rgba(22, 163, 74, 0.35)',
      }}
    >
      <MessageCircle size={18} /> WhatsApp
    </a>
  );
}
