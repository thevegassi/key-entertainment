'use client';

import { useState, type CSSProperties } from 'react';
import { trackGoal } from '@/lib/analytics';
import FormSuccess from '@/components/FormSuccess';
import { useTranslations } from 'next-intl';

const darkInput: CSSProperties = {
  background: 'rgba(255,255,255,0.1)',
  border: '1px solid rgba(255,255,255,0.4)',
  borderRadius: '8px',
  padding: '14px 16px',
  color: '#fff',
  fontSize: '1rem',
  fontFamily: 'inherit',
  width: '100%',
};

export default function LabelInquiryForm() {
  const t = useTranslations();
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@keyent.kz', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('done');
        trackGoal('lead_form_submit');
        trackGoal('lead_label');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') return <FormSuccess tone="dark" />;

  return (
    <form
      onSubmit={handleSubmit}
      className="contact-form contact-form--dark"
      style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', maxWidth: '640px', margin: 0, textAlign: 'left' }}
    >
      <input type="hidden" name="_subject" value="Заявка — Label / Демо" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <label className="fld"><span className="fld__label">{t('fld_artist')}</span><input type="text" name="Псевдоним" placeholder="Artist Name" autoComplete="nickname" required style={darkInput} /></label>
      <label className="fld"><span className="fld__label">{t('fld_email')}</span><input type="email" name="Email" placeholder="mail@example.com" autoComplete="email" spellCheck={false} required style={darkInput} /></label>
      <label className="fld" style={{ gridColumn: 'span 2' }}><span className="fld__label">{t('fld_link_track')}</span><input type="url" name="Ссылка на трек" placeholder="SoundCloud / Drive / YouTube" autoComplete="off" spellCheck={false} style={{ ...darkInput }} /></label>
      <label className="fld" style={{ gridColumn: 'span 2' }}><span className="fld__label">{t('fld_about')}</span><textarea placeholder={t('label_form_about_ph')} name="Кратко о себе" rows={4} autoComplete="off" style={{ ...darkInput }} /></label>
      {status === 'error' && <p role="alert" style={{ color: '#ff8585', fontSize: '0.9375rem', gridColumn: 'span 2' }}>{t('val_error')}</p>}
      <button type="submit" disabled={status === 'sending'} className="submit-btn">
        {status === 'sending' ? t('val_sending') : t('label_form_submit')}
      </button>
    </form>
  );
}
