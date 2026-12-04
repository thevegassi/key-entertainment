'use client';

import { useState, type CSSProperties } from 'react';  // поля стилизует .contact-form--dark в globals.css
import { trackGoal } from '@/lib/analytics';
import FormSuccess from '@/components/FormSuccess';
import { useTranslations } from 'next-intl';

const lightInput: CSSProperties = {};

export default function ContactForm() {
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
        trackGoal('lead_contact');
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
    <form onSubmit={handleSubmit} className="contact-form contact-form--dark" style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '640px', margin: 0 }}>
      <input type="hidden" name="_autoresponse" value="Спасибо за обращение! Мы получили вашу заявку и свяжемся с вами в течение 24 часов. — Key Entertainment" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: 'none' }} />
      <input type="hidden" name="_subject" value="Заявка — Контакты" />
      <label className="fld"><span className="fld__label">{t('fld_name')}</span><input placeholder={t('contacts_form_name_ph')} type="text" name="Имя" autoComplete="name" required style={lightInput} /></label>
      <label className="fld"><span className="fld__label">{t('fld_email')}</span><input type="email" name="Email" placeholder={t('contacts_form_email_ph')} autoComplete="email" spellCheck={false} required style={lightInput} /></label>
      <label className="fld"><span className="fld__label">{t('fld_phone')}</span><input type="tel" name="Телефон" placeholder="+7" autoComplete="tel" inputMode="tel" style={lightInput} /></label>
      <label className="fld"><span className="fld__label">{t('fld_message')}</span><textarea placeholder={t('contacts_form_msg_ph')} name="Сообщение" autoComplete="off" rows={5} style={lightInput} /></label>
      {status === 'error' && <p role="alert" style={{ color: '#ff8585', fontSize: '0.9375rem' }}>{t('val_error')}</p>}
      <button type="submit" disabled={status === 'sending'} className="submit-btn" style={{ gridColumn: 'auto' }}>
        {status === 'sending' ? t('val_sending') : t('contacts_form_submit')}
      </button>
      <p className="form-note">{t('form_reply_note')}</p>
    </form>
  );
}
