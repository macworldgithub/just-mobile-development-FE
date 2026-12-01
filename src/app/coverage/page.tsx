'use strict';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './coverage.module.css';

export const metadata = {
  title: 'Mobile Network Coverage Map | JustMobile',
  description:
    'Check predicted 4G and 5G outdoor mobile network coverage across Australia before you purchase a JustMobile plan.',
};

const OFFICIAL_COVERAGE_MAP_URL =
  'https://www.telstrawholesale.com.au/products/mobiles/coverage.html';

const INFO_CARDS = [
  {
    title: '4G & 5G Plan Access',
    text: 'Voice calling requires a compatible 4G/VoLTE unlocked handset. 5G access is provided on the 45GB plan and above, requires a compatible 5G handset, and is available in selected areas.',
  },
  {
    title: 'Predicted Outdoor Coverage',
    text: 'Coverage maps show predicted outdoor signal coverage prepared in accordance with the Telecommunications (Mobile Network Coverage Maps) Industry Standard 2026. Actual coverage and speeds may vary due to location, indoor building materials, terrain, weather, device capability, and network congestion.',
  },
  {
    title: 'Emergency Calls (000 / 112)',
    text: 'Mobile services rely on handset power, device compatibility, and available mobile network coverage. If your handset has no battery, is faulty, is incompatible with the available network, or is outside mobile coverage, you may be unable to call 000.',
  },
  {
    title: 'Before You Purchase',
    text: 'Check likely coverage at your home, work, and regularly visited areas before purchasing a plan, and review our Terms of Service and Critical Information Summary for full plan inclusions and speed caps.',
  },
];

export default function CoveragePage() {
  return (
    <div className={styles.pageWrapper}>
      {/* Top Bar */}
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
            <Link href="/coverage" className={`${styles.navLink} ${styles.activeNavLink}`}>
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
            <Link href="/dfsv" className={styles.navLink}>
              DFSV Support
            </Link>
            <Link href="/" className={styles.backHomeBtn}>
              <span>← Back to Home</span>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Header */}
      <section className={styles.heroBanner}>
        <div className={styles.heroInner}>
          <span className={styles.badge}>NETWORK COVERAGE</span>
          <h1 className={styles.heroTitle}>Mobile Network Coverage Map</h1>
          <p className={styles.heroStatement}>
            JUSTmobile uses the Telstra Wholesale Mobile Network.
          </p>
          <p className={styles.heroFootprint}>
            The Telstra Wholesale Mobile Network covers more than 1.4 million sq km of
            Australia&apos;s landmass.
          </p>
          <div className={styles.pillRow}>
            <span className={styles.pill}>4G on all plans</span>
            <span className={styles.pill}>5G on 45GB+ plans</span>
            <span className={styles.pill}>Industry Standard 2026 compliant map</span>
            <span className={styles.pill}>Check address before purchase</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className={styles.mainContent}>
        <section className={styles.mapCard}>
          <div className={styles.mapCardBody}>
            <div className={styles.mapCopyWrap}>
              <h2 className={styles.mapTitle}>Check Predicted Coverage in Your Area</h2>
              <p className={styles.mapDesc}>
                Use the official interactive predictive coverage map to search your street
                address, suburb, or postcode for 4G and 5G outdoor signal coverage before
                purchasing a plan.
              </p>
            </div>

            <a
              href={OFFICIAL_COVERAGE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mapCtaBtn}
            >
              <span>Open Coverage Map</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.mapCardFooter}>
            <span>Opens the official interactive coverage checker in a new tab.</span>
            <span>
              Prepared in accordance with the{' '}
              <strong>
                Telecommunications (Mobile Network Coverage Maps) Industry Standard 2026
              </strong>
              .
            </span>
          </div>
        </section>

        <section>
          <h2 className={styles.sectionHeading}>Coverage &amp; Network Information</h2>
          <div className={styles.infoGrid}>
            {INFO_CARDS.map((card) => (
              <div key={card.title} className={styles.infoCard}>
                <h3 className={styles.infoCardTitle}>{card.title}</h3>
                <p className={styles.infoCardText}>{card.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.ctaBanner}>
          <div>
            <h2 className={styles.ctaBannerTitle}>Ready to get connected?</h2>
            <p className={styles.ctaBannerText}>
              Compare our SIM-only month-to-month plans or review our Terms of Service.
            </p>
          </div>
          <div className={styles.ctaActions}>
            <Link href="/terms" className={styles.ctaSecondary}>
              Terms of Service
            </Link>
            <Link href="/#plans" className={styles.ctaPrimary}>
              View Mobile Plans
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

