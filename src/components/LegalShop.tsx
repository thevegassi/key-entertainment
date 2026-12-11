'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useTranslations } from 'next-intl';

const DOC_KEYS = ['legal_doc1', 'legal_doc2', 'legal_doc3', 'legal_doc4'] as const;

type Errors = { name?: string; email?: string; phone?: string };

export default function LegalShop() {
  const t = useTranslations();
  const [activeDoc, setActiveDoc] = useState<(typeof DOC_KEYS)[number] | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (activeDoc && !d.open) d.showModal();
    if (!activeDoc && d.open) d.close();
  }, [activeDoc]);

  function openCheckout(key: (typeof DOC_KEYS)[number]) {
    setActiveDoc(key);
    setName('');
    setEmail('');
    setPhone('');
    setErrors({});
    setSending(false);
  }

  function closeCheckout() {
    setActiveDoc(null);
  }

  function validate() {
    const next: Errors = {};
    if (!name.trim() || name.trim().length < 2) next.name = t('val_min2');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) next.email = t('val_email');
    if (!phone.trim() || !/^\+\d{10,12}$/.test(phone.replace(/\s/g, ''))) next.phone = t('val_phone');
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!activeDoc || !validate()) return;
    setSending(true);
    const formData = new FormData();
    formData.append('Документ', t(`${activeDoc}_title`));
    formData.append('Имя', name);
    formData.append('Email', email);
    formData.append('Телефон', phone);
    formData.append('_subject', 'Запрос стоимости документа');
    formData.append('_captcha', 'false');
    try {
      await fetch('https://formsubmit.co/ajax/info@keyent.kz', {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' },
      });
    } finally {
      window.location.href = '/thank-you';
    }
  }

  return (
    <>
      <div className="legal-solutions-grid">
        {DOC_KEYS.map((key) => (
          <div key={key} className="solution-card spot">
            <div>
              <h3>{t(`${key}_title`)}</h3>
              <p>{t(`${key}_desc`)}</p>
            </div>
            <div>
              <button type="button" className="buy-btn" style={{ width: '100%' }} onClick={() => openCheckout(key)}>
                {t('legal_buy')}
              </button>
            </div>
          </div>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="legal-dialog"
        aria-labelledby="legal-dialog-title"
        onClose={() => setActiveDoc(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeCheckout();
        }}
      >
        {activeDoc && (
          <div className="legal-dialog__panel">
            <button type="button" className="legal-dialog__close" onClick={closeCheckout} aria-label={t('legal_cancel')}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
            </button>
            <p className="legal-dialog__eyebrow">LEGAL</p>
            <h3 id="legal-dialog-title" className="legal-dialog__title">{t(`${activeDoc}_title`)}</h3>
            <p className="legal-dialog__sub">{t('legal_modal_sub')}</p>

            {sending ? (
              <p className="legal-dialog__loading" role="status">{t('legal_loading')}</p>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="legal-dialog__form">
                <label className="fld">
                  <span className="fld__label">{t('fld_name')}</span>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('legal_modal_name_ph')} autoComplete="name" aria-invalid={!!errors.name} />
                  {errors.name && <span role="alert" className="legal-dialog__error">{errors.name}</span>}
                </label>
                <label className="fld">
                  <span className="fld__label">{t('fld_email')}</span>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="mail@example.com" autoComplete="email" spellCheck={false} aria-invalid={!!errors.email} />
                  {errors.email && <span role="alert" className="legal-dialog__error">{errors.email}</span>}
                </label>
                <label className="fld">
                  <span className="fld__label">{t('legal_modal_phone')}</span>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+7 701 000 00 00" autoComplete="tel" aria-invalid={!!errors.phone} />
                  {errors.phone && <span role="alert" className="legal-dialog__error">{errors.phone}</span>}
                </label>
                <button type="submit" className="submit-btn legal-dialog__submit">{t('legal_pay_btn')}</button>
              </form>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
