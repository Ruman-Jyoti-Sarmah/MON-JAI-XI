import { AnimatePresence, motion } from 'framer-motion';
import { Mail, MapPin, Phone, MessageSquare } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import {
  Field,
  TextAreaField,
  FormSuccess,
  isValidEmail,
} from '../components/FormKit';
import useForm from '../hooks/useForm';
import contactHero from '../assets/photos/contact-hero.jpg';
import { CONTACT } from '../data/siteData';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = 'Please enter your name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.message.trim()) errors.message = 'Please write your message.';
  return errors;
}

export default function Contact() {
  const { values, errors, submitted, handleChange, handleSubmit, reset } = useForm({
    initialValues: INITIAL_VALUES,
    validate,
    storageKey: 'mjx-messages',
  });

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk"
        accent="Cricket"
        subtitle="Questions about registration, branches, scholarships or sponsorship? Write to us."
        image={contactHero}
        imageAlt="River and green hills in Assam"
      />

      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <div className="form-layout">
            <Reveal>
              <div className="form-card">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                    >
                      <FormSuccess
                        title="Message Sent!"
                        message={`Thank you, ${values.name}. Your message has been saved and our team will reply to ${values.email} soon.`}
                        onReset={reset}
                        resetLabel="Send another message"
                      />
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      onSubmit={handleSubmit}
                      noValidate
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          marginBottom: 26,
                        }}
                      >
                        <div className="info-icon">
                          <MessageSquare size={22} />
                        </div>
                        <h3
                          style={{
                            fontFamily: 'var(--font-display)',
                            fontSize: '1.7rem',
                            fontWeight: 400,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase',
                            lineHeight: 1.1,
                          }}
                        >
                          Send Us A Message
                        </h3>
                      </div>

                      <div className="form-grid">
                        <Field
                          label="Your Name"
                          name="name"
                          placeholder="e.g. Priyam Deka"
                          value={values.name}
                          onChange={handleChange}
                          error={errors.name}
                          required
                        />
                        <Field
                          label="Email Address"
                          name="email"
                          type="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={handleChange}
                          error={errors.email}
                          required
                        />
                        <div className="full">
                          <Field
                            label="Subject"
                            name="subject"
                            placeholder="e.g. Scholarship exam enquiry"
                            value={values.subject}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="full">
                          <TextAreaField
                            label="Message"
                            name="message"
                            placeholder="Write your message here..."
                            value={values.message}
                            onChange={handleChange}
                            error={errors.message}
                            required
                          />
                        </div>
                        <div className="full">
                          <button type="submit" className="btn btn-gold btn-lg btn-block">
                            Send Message
                          </button>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="cards-grid cols-2" style={{ gridTemplateColumns: '1fr', gap: 18 }}>
                <div className="info-card">
                  <div className="info-icon">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4>Email Us</h4>
                    <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4>Call Us</h4>
                    <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a>
                  </div>
                </div>
                <div className="info-card">
                  <div className="info-icon">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4>Head Office</h4>
                    <p>{CONTACT.location}</p>
                  </div>
                </div>
              </div>
              <div className="side-card" style={{ marginTop: 20 }}>
                <h3>New Branch Enquiry</h3>
                <p style={{ marginBottom: 0 }}>
                  Want to start a MON-JAI-XI branch in your city? Choose &ldquo;New branch
                  enquiry&rdquo; as the subject and tell us about your city and local players.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
