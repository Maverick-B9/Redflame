import { useState, type FormEvent } from 'react';
import { SITE_URL } from '../data';
import { useDocumentMeta } from '../hooks';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useDocumentMeta({
    title: 'Contact Us | Red Flame',
    canonical: `${SITE_URL}/pages/contact-us`,
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="page-width--narrow rf-contact-page">
      <h1 className="main-page-title">Send us a message</h1>
      <p className="rf-contact-sub">We will get back to you.</p>

      {sent ? (
        <div className="rf-contact-sent">
          Thank you for contacting us. We will respond shortly.
        </div>
      ) : (
        <form className="rf-contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <textarea
            rows={5}
            placeholder="Comment"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />
          <button type="submit" className="rf-btn rf-btn--primary">
            Send
          </button>
        </form>
      )}

      <hr className="rf-contact-hr" />

      <div className="contact-wrapper">
        <div className="email-contact">
          <h4>Email US</h4>
          <a href="mailto:support@redflame.in">support@redflame.in</a>
        </div>
        <div className="call-contact">
          <h4>Call Us</h4>
          <a href="tel:+917353941416">+91 73539 41416</a>
          <small>(Mon to Sat 10:30AM and 05:30PM)</small>
        </div>
      </div>
    </div>
  );
}
