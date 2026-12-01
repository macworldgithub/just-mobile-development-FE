'use strict';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { QuickExitButton } from '@/components/QuickExitButton';
import styles from './dfsv.module.css';

export const metadata = {
  title: 'Domestic, Family & Sexual Violence Support Policy | JustMobile',
  description:
    'How JustMobile supports customers affected by domestic, family or sexual violence under the ACMA Telecommunications DFSV Industry Standard 2025.',
};

export default function DfsvPage() {
  return (
    <div className={styles.pageWrapper}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <Link href="/" aria-label="JustMobile Home">
            <Image
              src="/brand/logos/justmobile-wordmark-ink.svg"
              alt="JustMobile"
              width={140}
              height={32}
              priority
            />
          </Link>
          <nav className={styles.navLinks}>
            <Link href="/coverage" className={styles.navLink}>
              Coverage Map
            </Link>
            <Link href="/terms" className={styles.navLink}>
              Terms of Service
            </Link>
            <Link href="/privacy" className={styles.navLink}>
              Privacy Policy
            </Link>
            <Link href="/hardship" className={styles.navLink}>
              Financial Hardship
            </Link>
            <Link href="/dfsv" className={`${styles.navLink} ${styles.activeNavLink}`}>
              DFSV Support
            </Link>
            <QuickExitButton variant="inline" />
            <Link href="/" className={styles.backHomeBtn}>
              <span>← Back to Home</span>
            </Link>
          </nav>
        </div>
      </header>

      <section className={styles.heroBanner}>
        <div className={styles.heroInner}>
          <div className={styles.heroTopRow}>
            <span className={styles.badge}>
              ACMA DFSV INDUSTRY STANDARD 2025 · PRIORITY CARE &amp; PRIVACY LOCK
            </span>
          </div>
          <h1 className={styles.heroTitle}>
            Domestic, Family &amp; Sexual Violence Support Policy
          </h1>
          <p className={styles.heroSub}>
            Stay connected safely. If you or someone you know is experiencing domestic, family, or sexual violence, JustMobile provides priority connection protection, confidential handling, and zero-fee service separation without requiring intrusive proof.
          </p>
          <div className={styles.heroMeta}>
            In immediate danger? Call <strong>000</strong> (or <strong>112</strong> from mobile). Confidential 24/7 DFSV counselling: <strong>1800RESPECT (1800 737 732)</strong>.
          </div>
        </div>
      </section>

      <main className={styles.contentContainer}>
        <div className={styles.safetyNotice}>
          <p className={styles.safetyNoticeText}>
            <strong>Need to leave this page quickly?</strong> Select <strong>Quick Exit</strong> to immediately leave JustMobile and open the Bureau of Meteorology. If another person monitors your device, consider clearing your browser history after browsing.
          </p>
          <QuickExitButton variant="inline" />
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>1. Our Commitment &amp; Immediate Connection Safety</h2>
          <p className={styles.textParagraph}>
            Your mobile service is often your lifeline to safety, emergency responders, trusted family members, and support services. JustMobile operates in accordance with the <strong>Telecommunications (Domestic, Family and Sexual Violence Consumer Protections) Industry Standard 2025</strong>.
          </p>
          <div className={styles.highlightGrid}>
            <div className={styles.highlightCard}>
              <h3 className={styles.highlightTitle}>Urgent Priority Reconnection</h3>
              <p className={styles.highlightBody}>
                If your mobile service has been suspended, barred, or restricted due to DFSV-related financial distress or perpetrator interference, we commit to urgent priority suspension reversal and reconnection review.
              </p>
            </div>
            <div className={styles.highlightCard}>
              <h3 className={styles.highlightTitle}>Minimum 30-Day Protection</h3>
              <p className={styles.highlightBody}>
                Once you disclose DFSV circumstances, we immediately pause disconnections, credit reporting, external debt collection referrals, and late payment fees for a minimum of 30 days while working with you safely.
              </p>
            </div>
            <div className={styles.highlightCard}>
              <h3 className={styles.highlightTitle}>No Evidence Required</h3>
              <p className={styles.highlightBody}>
                You will never be asked to provide police reports, Apprehended Violence Orders (AVOs), medical letters, or court orders to receive immediate DFSV care and account protection.
              </p>
            </div>
            <div className={styles.highlightCard}>
              <h3 className={styles.highlightTitle}>$0 Account Separation</h3>
              <p className={styles.highlightBody}>
                We assist you to separate your mobile number into a private, confidential JustMobile account — or arrange an equivalent mobile service or new number — with $0 separation, transfer, or penalty fees.
              </p>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>2. How to Contact Us Safely &amp; Privately</h2>
          <p className={styles.textParagraph}>
            You do not have to explain sensitive details repeatedly. Tell us your preferred <strong>safe contact channel</strong> and <strong>safe callback window</strong> via any qualifying channel below, or have an authorised support worker, advocate, or financial counsellor contact us on your behalf:
          </p>
          <ul className={styles.bulletList}>
            <li>
              <strong>Confidential Email / Priority Queue:</strong>{' '}
              <a href="mailto:info@justmobile.ai" className={styles.linkInline}>
                info@justmobile.ai
              </a>{' '}
              (include a safe return email or safe phone number and times we may reply safely)
            </li>
            <li>
              <strong>Support Line:</strong>{' '}
              <a href="tel:1300492002" className={styles.linkInline}>
                1300 492 002
              </a>{' '}
              (Mon–Fri, 9:00 AM – 5:00 PM AEST/AEDT)
            </li>
            <li>
              <strong>Bele AI Priority Triage (24/7):</strong> Message our chat assistant on this website to trigger an instant private escalation (ref <code>DFSV-JM-...</code>) directly to our specialist team at <code>info@justmobile.ai</code>.
            </li>
            <li>
              <strong>Accessibility &amp; Language Support:</strong> National Relay Service <strong>133 677</strong> · Translating &amp; Interpreting Service (TIS National) <strong>131 450</strong>.
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>3. Confidentiality, Joint Accounts &amp; Privacy Lock</h2>
          <ul className={styles.bulletList}>
            <li>
              <strong>Zero Tip-Off Protection:</strong> If your service is linked to an abusive partner&apos;s or shared account, JustMobile will <strong>not</strong> send emails, SMS alerts, or callback notifications to existing registered contact details unless you explicitly confirm it is safe to do so.
            </li>
            <li>
              <strong>Address &amp; Billing Confidentiality:</strong> We protect your updated residential address, safe contact information, and restricted case notes so they are never visible to other household or primary account holders.
            </li>
            <li>
              <strong>Emergency Calls (000 / 112):</strong> Calls to Triple Zero (000) and 112 remain free of charge whenever a compatible Australian mobile network signal is available.
            </li>
            <li>
              <strong>No Penalty or Early Exit Fees:</strong> All JustMobile plans are month-to-month with $0 exit fees; any applicable late fees on DFSV-protected accounts are waived. For longer-term payment arrangements, also see our{' '}
              <Link href="/hardship" className={styles.linkInline}>
                Financial Hardship Policy
              </Link>
              .
            </li>
          </ul>
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionHeader}>4. Free Confidential External Support Services</h2>
          <p className={styles.textParagraph}>
            Independent 24/7 support, safety planning, counselling, and complaints escalation are available across Australia:
          </p>
          <div className={styles.tableWrap}>
            <table className={styles.helplineTable}>
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Phone / Contact</th>
                  <th>How They Help</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Emergency Services</strong></td>
                  <td><strong>000</strong> (or <strong>112</strong> from mobile)</td>
                  <td>Immediate Police, Fire, or Ambulance response (24/7)</td>
                </tr>
                <tr>
                  <td><strong>1800RESPECT</strong></td>
                  <td><strong>1800 737 732</strong> · 1800respect.org.au</td>
                  <td>24/7 National DFSV Counselling, Information &amp; Support</td>
                </tr>
                <tr>
                  <td><strong>Lifeline</strong></td>
                  <td><strong>13 11 14</strong> · lifeline.org.au</td>
                  <td>24/7 crisis support and suicide prevention</td>
                </tr>
                <tr>
                  <td><strong>Men&apos;s Referral Service</strong></td>
                  <td><strong>1300 766 491</strong></td>
                  <td>Confidential support and referrals for people using violence</td>
                </tr>
                <tr>
                  <td><strong>Kids Helpline</strong></td>
                  <td><strong>1800 55 1800</strong></td>
                  <td>24/7 free counselling for young people aged 5–25</td>
                </tr>
                <tr>
                  <td><strong>National Debt Helpline</strong></td>
                  <td><strong>1800 007 007</strong> · ndh.org.au</td>
                  <td>Free independent financial counselling and debt advocacy</td>
                </tr>
                <tr>
                  <td><strong>National Relay / TIS National</strong></td>
                  <td><strong>133 677</strong> (NRS) · <strong>131 450</strong> (TIS)</td>
                  <td>Hearing/speech accessibility and 24/7 phone interpreting</td>
                </tr>
                <tr>
                  <td><strong>Telecommunications Industry Ombudsman (TIO)</strong></td>
                  <td><strong>1800 062 058</strong> · tio.com.au</td>
                  <td>Free, independent telco complaint &amp; DFSV dispute resolution</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <div className={styles.footerNote}>
          JustMobile Pty Ltd (ABN 48 672 819 204) · Need private support right now? Email{' '}
          <a href="mailto:info@justmobile.ai">info@justmobile.ai</a>, call{' '}
          <a href="tel:1300492002">1300 492 002</a>, or review our{' '}
          <Link href="/privacy">Privacy Policy</Link> and <Link href="/terms">Terms of Service</Link>.
        </div>
      </main>

      <QuickExitButton variant="floating" />
    </div>
  );
}

