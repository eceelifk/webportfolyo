import { useState } from 'react';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import { useLanguage } from '../../context/LanguageContext';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

// İletişim formu: alan doğrulaması (validasyon) ve gönderim simülasyonu içerir
export default function ContactForm() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Form alanlarını kontrol edip hata nesnesi döndürür
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = t('contact.form.errors.nameRequired');
    }
    if (!formData.email.trim()) {
      newErrors.email = t('contact.form.errors.emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = t('contact.form.errors.emailInvalid');
    }
    if (!formData.subject.trim()) {
      newErrors.subject = t('contact.form.errors.subjectRequired');
    }
    if (formData.message.trim().length < 10) {
      newErrors.message = t('contact.form.errors.messageRequired');
    }
    return newErrors;
  };

  // Kullanıcı yazdıkça ilgili state alanını güncelle ve varsa hatasını temizle
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  };

  // Form gönderildiğinde doğrulama yap; hata yoksa formu sıfırlayıp başarı mesajı göster
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setFormData(initialForm);
  };

  return (
    <form className="contact-form card" onSubmit={handleSubmit} noValidate>
      {submitted && (
        <div className="form-success" role="status">
          <FiCheckCircle size={18} />
          <span>{t('contact.form.success')}</span>
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">{t('contact.form.name')}</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder={t('contact.form.namePlaceholder')}
          className={errors.name ? 'input-error' : ''}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">{t('contact.form.email')}</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder={t('contact.form.emailPlaceholder')}
          className={errors.email ? 'input-error' : ''}
        />
        {errors.email && <span className="error-text">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="subject">{t('contact.form.subject')}</label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder={t('contact.form.subjectPlaceholder')}
          className={errors.subject ? 'input-error' : ''}
        />
        {errors.subject && <span className="error-text">{errors.subject}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="message">{t('contact.form.message')}</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={formData.message}
          onChange={handleChange}
          placeholder={t('contact.form.messagePlaceholder')}
          className={errors.message ? 'input-error' : ''}
        />
        {errors.message && <span className="error-text">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-full">
        <FiSend size={16} />
        {t('contact.form.submit')}
      </button>
    </form>
  );
}
