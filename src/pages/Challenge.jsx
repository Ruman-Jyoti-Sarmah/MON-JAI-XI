import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Swords } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import {
  Field,
  SelectField,
  TextAreaField,
  FormSuccess,
  isValidEmail,
  isValidPhone,
} from '../components/FormKit';
import useForm from '../hooks/useForm';
import challengeHero from '../assets/photos/challenge-hero.jpg';
import { todayISO } from '../utils/format';

const INITIAL_VALUES = {
  teamName: '',
  captainName: '',
  phone: '',
  email: '',
  city: '',
  format: '',
  preferredDate: '',
  venue: '',
  message: '',
  agree: false,
};

function validate(values) {
  const errors = {};
  if (!values.teamName.trim()) errors.teamName = 'Please enter your team name.';
  if (!values.captainName.trim()) errors.captainName = 'Please enter the captain or contact name.';
  if (!values.phone.trim()) errors.phone = 'Please enter a phone number.';
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid 10-digit phone number.';
  if (!values.email.trim()) errors.email = 'Please enter an email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.city.trim()) errors.city = 'Please enter your city or town.';
  if (!values.format) errors.format = 'Please choose a match format.';
  if (!values.preferredDate) errors.preferredDate = 'Please choose a preferred date.';
  else if (values.preferredDate < todayISO()) errors.preferredDate = 'Choose today or a future date.';
  if (!values.agree) errors.agree = 'Please accept the challenge terms to continue.';
  return errors;
}

export default function Challenge() {
  const { values, errors, submitted, handleChange, handleSubmit, reset } = useForm({
    initialValues: INITIAL_VALUES,
    validate,
    storageKey: 'mjx-challenges',
  });

  return (
    <>
      <PageHero
        eyebrow="Challenge Us"
        title="Think Your Team"
        accent="Can Beat Us?"
        subtitle="Fill the challenge form below. Our team will review it and get back to you to fix the match."
        image={challengeHero}
        imageAlt="Cricketer diving to catch a ball"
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
                        title="Challenge Sent!"
                        message={`${values.teamName}, your challenge has been saved. Our team will contact ${values.captainName} on ${values.phone} to confirm the match details.`}
                        onReset={reset}
                        resetLabel="Send another challenge"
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
                          <Swords size={22} />
                        </div>
                        <div>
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
                            Match Challenge Form
                          </h3>
                          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                            Challenge is confirmed only after this form is submitted.
                          </p>
                        </div>
                      </div>

                      <div className="form-grid">
                        <Field
                          label="Your Team Name"
                          name="teamName"
                          placeholder="e.g. Nalbari Warriors"
                          value={values.teamName}
                          onChange={handleChange}
                          error={errors.teamName}
                          required
                        />
                        <Field
                          label="Captain / Contact Name"
                          name="captainName"
                          placeholder="e.g. Rahul Das"
                          value={values.captainName}
                          onChange={handleChange}
                          error={errors.captainName}
                          required
                        />
                        <Field
                          label="Phone Number"
                          name="phone"
                          type="tel"
                          placeholder="e.g. 98765 43210"
                          value={values.phone}
                          onChange={handleChange}
                          error={errors.phone}
                          required
                        />
                        <Field
                          label="Email Address"
                          name="email"
                          type="email"
                          placeholder="team@example.com"
                          value={values.email}
                          onChange={handleChange}
                          error={errors.email}
                          required
                        />
                        <Field
                          label="City / Town"
                          name="city"
                          placeholder="e.g. Guwahati"
                          value={values.city}
                          onChange={handleChange}
                          error={errors.city}
                          required
                        />
                        <SelectField
                          label="Match Format"
                          name="format"
                          placeholder="Select format"
                          options={['T20', '20 Overs', '40 Overs', '50 Overs', 'Tennis Ball Cricket']}
                          value={values.format}
                          onChange={handleChange}
                          error={errors.format}
                          required
                        />
                        <Field
                          label="Preferred Date"
                          name="preferredDate"
                          type="date"
                          min={todayISO()}
                          value={values.preferredDate}
                          onChange={handleChange}
                          error={errors.preferredDate}
                          required
                        />
                        <Field
                          label="Preferred Venue"
                          name="venue"
                          placeholder="e.g. Nalbari College Ground"
                          value={values.venue}
                          onChange={handleChange}
                        />
                        <div className="full">
                          <TextAreaField
                            label="Message To MON-JAI-XI"
                            name="message"
                            placeholder="Tell us about your team, players and any special request..."
                            value={values.message}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="full">
                          <label className="checkbox-row">
                            <input
                              type="checkbox"
                              name="agree"
                              checked={values.agree}
                              onChange={handleChange}
                            />
                            <span>
                              I confirm our team is ready to play and agree to follow fair play and
                              the rules set by MON-JAI-XI.
                            </span>
                          </label>
                          {errors.agree && <span className="field-error">{errors.agree}</span>}
                        </div>
                        <div className="full">
                          <button type="submit" className="btn btn-gold btn-lg btn-block">
                            Submit Challenge
                          </button>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="side-card">
                <h3>Challenge Rules</h3>
                <p>Simple rules to keep the game fair and fun for everyone.</p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Submit this form at least 7 days before the match
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Both teams share the ground and umpiring cost
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> 11 players per side, valid ID proof required
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Respect for umpires and opponents is a must
                  </li>
                </ul>
              </div>
              <div className="side-card">
                <h3>What Happens Next?</h3>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Our team reviews your challenge
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> We call you to confirm date and venue
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Match details are announced on our channels
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
