import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Handshake, Medal, Star, Trophy } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import SectionHeading from '../components/SectionHeading';
import {
  Field,
  SelectField,
  TextAreaField,
  FormSuccess,
  isValidEmail,
  isValidPhone,
} from '../components/FormKit';
import useForm from '../hooks/useForm';
import sponsorsHero from '../assets/photos/sponsors-hero.jpg';
import { SPONSORS } from '../data/siteData';

const TIERS = [
  {
    icon: Trophy,
    name: 'Title Sponsor',
    tagline: 'Your brand on every jersey',
    perks: [
      'Logo on team jersey and banner',
      'Name in every match announcement',
      'Premium banner at all home matches',
      'Social media feature series',
    ],
    featured: true,
  },
  {
    icon: Medal,
    name: 'Gold Partner',
    tagline: 'Stand with the team',
    perks: [
      'Logo on team banner',
      'Mention in match announcements',
      'Banner at home matches',
      'Social media thank-you post',
    ],
  },
  {
    icon: Handshake,
    name: 'Community Partner',
    tagline: 'Support a social cause',
    perks: [
      'Support scholarship exams',
      'Support community service drives',
      'Logo on event backdrop',
      'Certificate of appreciation',
    ],
  },
];

const INITIAL_VALUES = {
  organisation: '',
  contactPerson: '',
  phone: '',
  email: '',
  tier: '',
  budget: '',
  message: '',
  agree: false,
};

function validate(values) {
  const errors = {};
  if (!values.organisation.trim())
    errors.organisation = 'Please enter your company or organisation name.';
  if (!values.contactPerson.trim()) errors.contactPerson = 'Please enter a contact name.';
  if (!values.phone.trim()) errors.phone = 'Please enter a phone number.';
  else if (!isValidPhone(values.phone)) errors.phone = 'Enter a valid 10-digit phone number.';
  if (!values.email.trim()) errors.email = 'Please enter an email address.';
  else if (!isValidEmail(values.email)) errors.email = 'Enter a valid email address.';
  if (!values.tier) errors.tier = 'Please choose a sponsorship type.';
  if (!values.agree) errors.agree = 'Please accept to continue.';
  return errors;
}

export default function Sponsors() {
  const { values, errors, submitted, handleChange, handleSubmit, reset } = useForm({
    initialValues: INITIAL_VALUES,
    validate,
    storageKey: 'mjx-sponsors',
  });

  return (
    <>
      <PageHero
        eyebrow="Sponsorship"
        title="Partner with"
        accent="MON-JAI-XI"
        subtitle="Your support helps us run tournaments, scholarship exams and community work. Fill the form below to become a sponsor."
        image={sponsorsHero}
        imageAlt="Local cricket match on a village ground"
      />

      {/* Our sponsors */}
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Our Sponsors"
            title="Brands That"
            accent="Back Us"
            subtitle="The partners who support MON-JAI-XI on and off the ground."
          />
          <div className="sponsor-grid">
            {SPONSORS.map((sponsor, i) => (
              <Reveal key={sponsor.name} delay={i * 0.08}>
                <div className="sponsor-card">
                  <div className={`sponsor-logo ${sponsor.tone === 'dark' ? 'dark' : ''}`}>
                    <img src={sponsor.logo} alt={`${sponsor.name} logo`} />
                  </div>
                  <span className="person-role">{sponsor.role}</span>
                  <h3 className="person-name">{sponsor.name}</h3>
                  <p className="person-bio">{sponsor.description}</p>
                  {sponsor.website && (
                    <a
                      href={sponsor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sponsor-link"
                    >
                      Visit website <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Sponsorship Options"
            title="Ways To"
            accent="Support Us"
            subtitle="Pick the partnership that fits your brand."
          />
          <div className="team-grid">
            {TIERS.map((tier, i) => {
              const Icon = tier.icon;
              return (
                <Reveal key={tier.name} delay={i * 0.08}>
                  <div
                    className="person-card"
                    style={{
                      textAlign: 'left',
                      height: '100%',
                      ...(tier.featured
                        ? { borderColor: '#d3c9b4', background: 'var(--bg-soft)' }
                        : {}),
                    }}
                  >
                    <div
                      className="pillar-icon"
                      style={{ marginLeft: 0, marginBottom: 18 }}
                    >
                      <Icon size={24} />
                    </div>
                    {tier.featured && (
                      <span className="player-tag" style={{ marginTop: 0, marginBottom: 12 }}>
                        <Star size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                        Most Popular
                      </span>
                    )}
                    <h3 className="person-name">{tier.name}</h3>
                    <p className="person-bio" style={{ marginBottom: 18 }}>
                      {tier.tagline}
                    </p>
                    <ul className="check-list">
                      {tier.perks.map((perk) => (
                        <li key={perk}>
                          <CheckCircle2 size={17} /> {perk}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Sponsor form */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <SectionHeading
            eyebrow="Become A Sponsor"
            title="Sponsorship"
            accent="Form"
            subtitle="Fill this form and our team will contact you with the full sponsorship details."
          />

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
                        title="Thank You For Supporting Us!"
                        message={`${values.organisation}, your sponsorship request has been saved. Our team will contact ${values.contactPerson} on ${values.phone} with the next steps.`}
                        onReset={reset}
                        resetLabel="Submit another request"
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
                          <Handshake size={22} />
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
                            Sponsor Request Form
                          </h3>
                          <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
                            Sponsorship starts only after this form is submitted.
                          </p>
                        </div>
                      </div>

                      <div className="form-grid">
                        <Field
                          label="Company / Organisation"
                          name="organisation"
                          placeholder="e.g. Kalita Sports Store"
                          value={values.organisation}
                          onChange={handleChange}
                          error={errors.organisation}
                          required
                        />
                        <Field
                          label="Contact Person"
                          name="contactPerson"
                          placeholder="e.g. Ankit Kalita"
                          value={values.contactPerson}
                          onChange={handleChange}
                          error={errors.contactPerson}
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
                          placeholder="company@example.com"
                          value={values.email}
                          onChange={handleChange}
                          error={errors.email}
                          required
                        />
                        <SelectField
                          label="Sponsorship Type"
                          name="tier"
                          placeholder="Select a plan"
                          options={['Title Sponsor', 'Gold Partner', 'Community Partner', 'Custom Support']}
                          value={values.tier}
                          onChange={handleChange}
                          error={errors.tier}
                          required
                        />
                        <SelectField
                          label="Approximate Budget"
                          name="budget"
                          placeholder="Select (optional)"
                          options={[
                            'Under ₹10,000',
                            '₹10,000 – ₹25,000',
                            '₹25,000 – ₹50,000',
                            '₹50,000+',
                            'Non-cash support',
                          ]}
                          value={values.budget}
                          onChange={handleChange}
                        />
                        <div className="full">
                          <TextAreaField
                            label="Message"
                            name="message"
                            placeholder="Tell us how you would like to support MON-JAI-XI..."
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
                              I am interested in sponsoring MON-JAI-XI and agree to be contacted by
                              the team.
                            </span>
                          </label>
                          {errors.agree && <span className="field-error">{errors.agree}</span>}
                        </div>
                        <div className="full">
                          <button type="submit" className="btn btn-gold btn-lg btn-block">
                            Submit Sponsorship Request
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
                <h3>Why Sponsor Us?</h3>
                <p>Your brand reaches thousands of fans and supports real change.</p>
                <ul className="check-list">
                  <li>
                    <CheckCircle2 size={18} /> Visibility at matches and community events
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Reach across 8 branches in 2 states
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Direct support for scholarship exams
                  </li>
                  <li>
                    <CheckCircle2 size={18} /> Association with India&apos;s largest cricket
                    community
                  </li>
                </ul>
              </div>
              <div className="side-card">
                <h3>Custom Support</h3>
                <p>
                  Want to sponsor kits, refreshments, a tournament or the scholarship exam
                  instead? Mention it in the form and we will design a plan with you.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
