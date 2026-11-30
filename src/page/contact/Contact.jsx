import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
  FaGithub, FaLinkedin, FaFacebook, FaInstagram, FaTiktok,
  FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaHome, FaPaperPlane
} from 'react-icons/fa';
import './Contact.css';

const contactDetails = [
  { label: 'EMAIL', value: 'trieu22676191@gmail.com', icon: FaEnvelope, href: 'mailto:trieu22676191@gmail.com' },
  { label: 'PHONE', value: '0362356676', icon: FaPhoneAlt, href: 'tel:0362356676' },
  { label: 'CURRENT ADDRESS', value: 'An Hoi Dong Ward, Ho Chi Minh City, Vietnam', icon: FaMapMarkerAlt },
  { label: 'HOMETOWN', value: 'Tan Long Commune, Dong Thap Province, Vietnam', icon: FaHome },
];

const socials = [
  { label: 'GitHub', url: 'https://github.com/trieu22676191', icon: FaGithub },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nguyenphutrieu2004', icon: FaLinkedin },
  { label: 'Facebook', url: 'https://www.facebook.com/teerius', icon: FaFacebook },
  { label: 'Instagram', url: 'https://www.instagram.com/_teerius_/', icon: FaInstagram },
  { label: 'TikTok', url: 'https://www.tiktok.com/@_teerius.04?is_from_webapp=1&sender_device=pc', icon: FaTiktok },
];

const Contact = () => {
  const form = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Name is required.';
    if (!formData.email.trim()) return 'Email is required.';
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) return 'Invalid email format.';
    if (!formData.subject.trim()) return 'Subject is required.';
    if (!formData.message.trim()) return 'Message is required.';
    return null;
  };

  const sendEmail = (event) => {
    event.preventDefault();

    const errorMessage = validateForm();
    if (errorMessage) {
      toast.error(errorMessage);
      return;
    }

    setIsSubmitting(true);

    emailjs.sendForm('service_fs5h4zj', 'template_bgf6dik', form.current, 'vw8fUo0S1agvu7Vbq')
      .then(() => {
        toast.success('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
        setIsSubmitting(false);
      }, () => {
        toast.error('Failed to send message. Please try again later.');
        setIsSubmitting(false);
      });
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-shell">
        <div className="contact-hero">
          <div>
            <h1>Let's build <em>something.</em></h1>
            <p className="contact-subheading">Have an idea, a role, or just a question? My inbox is open.</p>
          </div>
        </div>

        <div className="contact-layout">
          <aside className="contact-info-panel">
            <div className="contact-panel-top contact-info-top"><span>01 / CONTACT INFO</span><span>WHERE TO FIND ME</span></div>
            <div className="contact-info-body">
              <h2>Say hello<span>.</span></h2>
              <p className="contact-info-text">I'm open to internships, freelance work, and conversations about building things for the web.</p>

              <ul className="contact-details">
                {contactDetails.map(({ label, value, icon: Icon, href }) => (
                  <li key={label}>
                    <span className="contact-detail-icon"><Icon aria-hidden="true" /></span>
                    <span className="contact-detail-copy">
                      <span className="contact-detail-label">{label}</span>
                      {href ? <a href={href}>{value}</a> : <span className="contact-detail-value">{value}</span>}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="contact-social-block">
                <span className="contact-detail-label">SOCIAL MEDIA</span>
                <div className="contact-socials">
                  {socials.map(({ label, url, icon: Icon }) => (
                    <a key={label} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon aria-hidden="true" /></a>
                  ))}
                </div>
              </div>
            </div>
            <div className="contact-panel-foot"><span>REPLIES USUALLY WITHIN 24H</span><span>● AVAILABLE</span></div>
          </aside>

          <div className="contact-form-panel">
            <div className="contact-panel-top"><span><span className="contact-panel-dot" /> 02 / SEND A MESSAGE</span><span>MESSAGE.EXE ↗</span></div>
            <form ref={form} onSubmit={sendEmail} className="contact-form">
              <p className="contact-intro">
                Have a project in mind or an opportunity you'd like to discuss? Send me a message and I'll get back to you as soon as possible.
              </p>

              <div className="contact-form-row">
                <label className="contact-field">
                  <span>FULL NAME</span>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Nguyen Van A"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </label>
                <label className="contact-field">
                  <span>EMAIL ADDRESS</span>
                  <input
                    type="email"
                    name="email"
                    placeholder="e.g. nguyenvana@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                  />
                </label>
              </div>

              <label className="contact-field">
                <span>SUBJECT</span>
                <input
                  type="text"
                  name="subject"
                  placeholder="e.g. Hiring for Full-Stack Position"
                  value={formData.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </label>

              <label className="contact-field">
                <span>MESSAGE</span>
                <textarea
                  name="message"
                  placeholder="e.g. Hello Trieu, I would like to discuss..."
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                />
              </label>

              <button type="submit" className="contact-submit" disabled={isSubmitting}>
                {isSubmitting ? <span className="contact-spinner" aria-label="Sending" /> : <><span>Send message</span><FaPaperPlane aria-hidden="true" /></>}
              </button>
            </form>
          </div>
        </div>
        <div className="contact-endnote"><span>© 2026 NGUYEN PHU TRIEU</span><span>MADE WITH CURIOSITY & CODE ↗</span></div>
      </div>
      <ToastContainer position="bottom-right" theme="dark" />
    </section>
  );
};

export default Contact;
