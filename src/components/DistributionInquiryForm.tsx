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

export default function DistributionInquiryForm() {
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
        trackGoal('lead_distribution');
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
      <input type="hidden" name="_subject" value="Заявка — Distribution" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <label className="fld"><span className="fld__label">{t('fld_name')}</span><input placeholder={t('dist_form_name_ph')} type="text" name="Имя" autoComplete="name" required style={darkInput} /></label>
      <label className="fld"><span className="fld__label">{t('fld_email')}</span><input type="email" name="Email" placeholder="mail@example.com" autoComplete="email" spellCheck={false} required style={darkInput} /></label>
      <label className="fld" style={{ gridColumn: 'span 2' }}><span className="fld__label">{t('fld_link_demo')}</span><input type="url" name="Ссылка на демо" placeholder="https://soundcloud.com/..." autoComplete="off" spellCheck={false} style={{ ...darkInput }} /></label>
      <label className="fld" style={{ gridColumn: 'span 2' }}><span className="fld__label">{t('fld_type')}</span><input placeholder={t('dist_form_type_ph')} type="text" name="Тип партнерства" autoComplete="off" style={{ ...darkInput }} /></label>
      <label className="fld" style={{ gridColumn: 'span 2' }}><span className="fld__label">{t('fld_message')}</span><textarea placeholder={t('dist_form_msg_ph')} name="Сообщение" rows={4} autoComplete="off" style={{ ...darkInput }} /></label>
      {status === 'error' && <p role="alert" style={{ color: '#ff8585', fontSize: '0.9375rem', gridColumn: 'span 2' }}>{t('val_error')}</p>}
      <button type="submit" disabled={status === 'sending'} className="submit-btn">
        {status === 'sending' ? t('val_sending') : t('dist_form_submit')}
      </button>
    </form>
  );
}
