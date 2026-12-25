import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, UserPlus } from 'lucide-react';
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
import registerHero from '../assets/photos/register-hero.jpg';
import { BRANCHES } from '../data/siteData';
import { todayISO } from '../utils/format';

const BRANCH_OPTIONS = [...BRANCHES.map((b) => b.name), 'Other / New City'];

const INITIAL_VALUES = {
  fullName: '',
  dob: '',
  phone: '',
  email: '',
  city: '',
  branch: '',
  role: '',
  battingStyle: '',
  bowlingStyle: '',
  experience: '',
  message: '',
  terms: false,
};

function validate(values) {
  const errors = {};
  if (!values.fullName.trim()) errors.fullName = 'Please enter your full name.';
  if (!values.dob) errors.dob = 'Please select your date of birth.';
  else if (values.dob > todayISO()) errors.dob = 'Date of birth cannot be in the future.';
  if (!values.phone.trim()) errors.phone = 'Please enter your phone number.';
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid 10-digit phone number.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.city.trim()) errors.city = 'Please enter your city or town.';
  if (!values.branch) errors.branch = 'Please choose a branch.';
  if (!values.role) errors.role = 'Please choose your playing role.';
  if (!values.experience) errors.experience = 'Please choose your experience level.';
  if (!values.terms) errors.terms = 'Please accept the declaration to continue.';
  return errors;
}

export default function Register() {
  const { values, errors, submitted, handleChange, handleSubmit, reset } = useForm({
    initialValues: INITIAL_VALUES,
    validate,
    storageKey: 'mjx-registrations',
  });

  return (
    <>
      <PageHero
        eyebrow="Player Registration"
        title="Player"
        accent="registration"
        subtitle="Fill the form below to register for MON-JAI-XI trials. Our branch team will contact you."
        image={registerHero}
        imageAlt="Bat, ball and stumps on a cricket pitch"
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
                        title="Registration Received!"
                        message={`Thank you, ${values.fullName}. Your player registration has been saved. Our team from ${values.branch} will contact you on ${values.phone} soon.`}
                        onReset={reset}
                        resetLabel="Register another player"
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
                          <UserPlus size={22} />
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
                            Player Registration Form
                          </h3>
                          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                            Fields marked with <span style={{ color: 'var(--gold-bright)' }}>*</span>{' '}
                            are required.
                          </p>
                        </div>
                      </div>

                      <div className="form-grid">
                        <Field
                          label="Full Name"
                          name="fullName"
                          placeholder="e.g. Rohan Kalita"
                          value={values.fullName}
                          onChange={handleChange}
                          error={errors.fullName}
                          required
                        />
                        <Field
                          label="Date of Birth"
                          name="dob"
                          type="date"
                          max={todayISO()}
                          value={values.dob}
                          onChange={handleChange}
                          error={errors.dob}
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
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={handleChange}
                          error={errors.email}
                          required
                        />
                        <Field
                          label="City / Town"
                          name="city"
                          placeholder="e.g. Nalbari"
                          value={values.city}
                          onChange={handleChange}
                          error={errors.city}
                          required
                        />
                        <SelectField
                          label="Preferred Branch"
                          name="branch"
                          placeholder="Select your branch"
                          options={BRANCH_OPTIONS}
                          value={values.branch}
                          onChange={handleChange}
                          error={errors.branch}
                          required
                        />
                        <SelectField
                          label="Playing Role"
                          name="role"
                          placeholder="Select your role"
                          options={[
                            'Batter',
                            'Wicket-Keeper',
                            'All-Rounder',
                            'Fast Bowler',
                            'Spin Bowler',
                          ]}
                          value={values.role}
                          onChange={handleChange}
                          error={errors.role}
                          required
                        />
                        <SelectField
                          label="Experience Level"
                          name="experience"
                          placeholder="Select experience"
                          options={[
                            'Beginner',
                            'School / College Level',
                            'Club Level',
                            'District Level',
                          ]}
                          value={values.experience}
                          onChange={handleChange}
                          error={errors.experience}
                          required
                        />
                        <SelectField
                          label="Batting Style"
                          name="battingStyle"
                          placeholder="Select (optional)"
                          options={['Right-Handed', 'Left-Handed']}
                          value={values.battingStyle}
                          onChange={handleChange}
                        />
                        <SelectField
                          label="Bowling Style"
                          name="bowlingStyle"
                          placeholder="Select (optional)"
                          options={[
                            'Right-Arm Fast',
                            'Right-Arm Medium',
                            'Right-Arm Spin',
                            'Left-Arm Fast',
                            'Left-Arm Spin',
                            'Does Not Bowl',
                          ]}
                          value={values.bowlingStyle}
                          onChange={handleChange}
                        />
                        <div className="full">
                          <TextAreaField
                            label="Why do you want to join MON-JAI-XI?"
                            name="message"
                            placeholder="Tell us about your cricket experience, achievements or anything else..."
                            value={values.message}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="full">
                          <label className="checkbox-row">
                            <input
                              type="checkbox"
                              name="terms"
                              checked={values.terms}
                              onChange={handleChange}
                            />
                            <span>
                              I confirm that the details above are true, and I agree to follow the
                              code of conduct of MON-JAI-XI.
                            </span>
                          </label>
                          {errors.terms && <span className="field-error">{errors.terms}</span>}
                        </div>
                        <div className="full">
                          <button type="submit" className="btn btn-gold btn-lg btn-block">
                            Submit Registration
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
                <h3>How It Works</h3>
                <p>Registration takes three simple steps.</p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Submit this registration form
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Our branch team calls you for a trial
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Join practice and earn your jersey
                  </li>
                </ul>
              </div>
              <div className="side-card">
                <h3>Who Can Join?</h3>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Boys and girls from any city or village
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Beginners and experienced players
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Students, workers and professionals
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> People who love cricket and community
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
