'use strict';
'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { getApiUrl } from '@/config/api';
import styles from './admin.module.css';

interface CustomerRecord {
  id: string;
  custNo?: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  planName?: string;
  planPrice?: number;
  lineStatus?: string;
  createdAt: string;
  lastLoginAt?: string;
}

interface SubscriberRecord {
  id: string;
  email: string;
  source: string;
  status: string;
  createdAt: string;
}

interface BroadcastHistoryItem {
  id: string;
  subject: string;
  message: string;
  sentCount: number;
  targetCount: number;
  sentAt: string;
}

interface SupportCaseRecord {
  id: string;
  collection: 'complaints' | 'support_tickets' | 'bill_queries';
  referenceNumber: string;
  caseType: string;
  custNo?: string | null;
  contactName?: string | null;
  contactEmail?: string | null;
  summary: string;
  desiredOutcome?: string | null;
  invoiceId?: string | null;
  category?: string | null;
  urgent: boolean;
  restricted?: boolean;
  doNotContactAccountDetails?: boolean;
  safeContactChannel?: string | null;
  safeContactTime?: string | null;
  dfvProtectionApplied?: boolean;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';
  adminNote?: string | null;
  createdAt: string;
  updatedAt: string;
}

interface SupportCaseCounts {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  urgentOpen: number;
}

const formatStatus = (s?: string) => {
  if (!s) return 'Active';
  const upper = s.trim().toUpperCase();
  if (upper === 'ACTIVE') return 'Active';
  if (upper === 'DISCONNECTED') return 'Disconnected';
  if (upper === 'SUSPENDED') return 'Suspended';
  if (upper.includes('PROGRESS') || upper === 'PENDING') return 'Pending';
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
};

export default function AdminPage() {
  const router = useRouter();
  const { user, token, logout, isLoading } = useAuth();

  const [activeTab, setActiveTab] = useState<'subscribers' | 'marketing' | 'support'>('subscribers');

  // Customer Registry State
  const [stats, setStats] = useState<any>(null);
  const [customers, setCustomers] = useState<CustomerRecord[]>([]);
  const [loadingData, setLoadingData] = useState(true);
  const [deletingCustomerId, setDeletingCustomerId] = useState<string | null>(null);
  const [customerActionAlert, setCustomerActionAlert] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);

  // Support & Complaints State
  const [supportCases, setSupportCases] = useState<SupportCaseRecord[]>([]);
  const [supportCounts, setSupportCounts] = useState<SupportCaseCounts>({
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    urgentOpen: 0,
  });
  const [loadingSupportCases, setLoadingSupportCases] = useState(false);
  const [supportFilter, setSupportFilter] = useState<'ALL' | 'OPEN' | 'IN_PROGRESS' | 'RESOLVED'>('ALL');
  const [updatingCaseRef, setUpdatingCaseRef] = useState<string | null>(null);

  // Marketing & Newsletter Subscribers State
  const [subscribers, setSubscribers] = useState<SubscriberRecord[]>([]);
  const [loadingSubscribers, setLoadingSubscribers] = useState(false);
  const [broadcastHistory, setBroadcastHistory] = useState<BroadcastHistoryItem[]>([]);

  // Broadcast Draft Box State
  const [broadcastSubject, setBroadcastSubject] = useState(
    'Exclusive 5G Offer: 65GB for $40/mo with JustMobile'
  );
  const [broadcastMessage, setBroadcastMessage] = useState(
    `G'day,\n\nReady for Australia's straightforward mobile challenger? Switch today and get our flagship 65GB 5G Auto Plan for just $40/month with Zero Bill Shock and no lock-in contract.\n\nKeep your current number with zero downtime or pick a brand new 04XX mobile.\n\nClaim your eSIM instantly online: https://justmobile.com.au`
  );
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [broadcastAlert, setBroadcastAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const API_URL = getApiUrl();

  const fetchAdminData = useCallback(async (forceRefresh = false) => {
    if (!token) return;
    setLoadingData(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/admin/stats${forceRefresh ? '?refresh=1' : ''}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStats(data.stats);
        setCustomers(data.customers || []);
      }
    } catch (err) {
      console.error('Failed to load admin telemetry:', err);
    } finally {
      setLoadingData(false);
    }
  }, [token, API_URL]);

  const fetchSubscribers = useCallback(async () => {
    if (!token) return;
    setLoadingSubscribers(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const res = await fetch(`${API_URL}/api/newsletter/subscribers`, { headers });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubscribers(data.subscribers || []);
      }

      const histRes = await fetch(`${API_URL}/api/newsletter/broadcasts`, { headers });
      const histData = await histRes.json();
      if (histRes.ok && histData.success) {
        setBroadcastHistory(histData.history || []);
      }
    } catch (err) {
      console.error('Failed to fetch subscribers:', err);
    } finally {
      setLoadingSubscribers(false);
    }
  }, [token, API_URL]);

  const fetchSupportCases = useCallback(async () => {
    if (!token) return;
    setLoadingSupportCases(true);
    try {
      const res = await fetch(`${API_URL}/api/auth/admin/support-cases`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSupportCases(data.cases || []);
        if (data.counts) {
          setSupportCounts(data.counts);
        }
      }
    } catch (err) {
      console.error('Failed to fetch support cases:', err);
    } finally {
      setLoadingSupportCases(false);
    }
  }, [token, API_URL]);

  useEffect(() => {
    if (!isLoading) {
      if (!user || user.role !== 'admin') {
        router.push('/login?portal=admin');
      } else {
        fetchAdminData();
        fetchSubscribers();
        fetchSupportCases();
      }
    }
  }, [user, isLoading, router, fetchAdminData, fetchSubscribers, fetchSupportCases]);

  const handleUpdateSupportCaseStatus = async (
    c: SupportCaseRecord,
    nextStatus: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED',
  ) => {
    if (!token) return;
    setUpdatingCaseRef(c.referenceNumber);
    try {
      const res = await fetch(`${API_URL}/api/auth/admin/support-cases/status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          collection: c.collection,
          referenceNumber: c.referenceNumber,
          status: nextStatus,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        await fetchSupportCases();
      } else {
        alert(data.message || 'Failed to update case status.');
      }
    } catch {
      alert('Network error updating support case status.');
    } finally {
      setUpdatingCaseRef(null);
    }
  };

  const handleApplyTemplate = (type: 'deal' | 'network' | 'esim') => {
    if (type === 'deal') {
      setBroadcastSubject('Special Offer: 65GB 5G Plan for $40 with JustMobile');
      setBroadcastMessage(
        `G'day,\n\nReady for Australia's straightforward mobile challenger? Switch today and get our flagship 65GB 5G Auto Plan for just $40/month with Zero Bill Shock and no lock-in contract.\n\nKeep your current number with zero downtime or pick a brand new 04XX mobile.\n\nClaim your eSIM instantly online: https://justmobile.com.au`
      );
    } else if (type === 'network') {
      setBroadcastSubject('Network Update: High-Speed 5G Coverage Across Australia');
      setBroadcastMessage(
        `G'day,\n\nJUSTmobile uses the Telstra Wholesale Mobile Network, click here (https://justmobile.com.au/coverage) to learn more. The Telstra Wholesale Mobile Network covers more than 1.4 million sq km of Australia's landmass.\n\nTransparent pricing, no lock-in contracts, and zero hidden fees.\n\nExplore our coverage and plans: https://justmobile.com.au/coverage`
      );
    } else if (type === 'esim') {
      setBroadcastSubject('Instant Digital eSIM: Activated in Under 60 Seconds');
      setBroadcastMessage(
        `G'day,\n\nWhy wait for a plastic SIM card to arrive in the post? With JustMobile, your eSIM QR code is delivered straight to your screen and inbox.\n\nFully compatible with iPhone 11-16, Samsung Galaxy S20-S26, and Google Pixel devices.\n\nStart your connection today: https://justmobile.com.au`
      );
    }
  };

  const handleSendBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastSubject.trim() || !broadcastMessage.trim()) {
      setBroadcastAlert({ type: 'error', message: 'Please provide both a subject line and offer message.' });
      return;
    }

    if (subscribers.length === 0) {
      setBroadcastAlert({ type: 'error', message: 'There are currently 0 active subscribers in the registry.' });
      return;
    }

    setSendingBroadcast(true);
    setBroadcastAlert(null);

    try {
      const res = await fetch(`${API_URL}/api/newsletter/broadcast`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          subject: broadcastSubject.trim(),
          message: broadcastMessage.trim(),
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setBroadcastAlert({ type: 'success', message: data.message || `Broadcast sent to ${data.count} subscribers.` });
        fetchSubscribers();
      } else {
        setBroadcastAlert({ type: 'error', message: data.message || 'Failed to dispatch broadcast campaign.' });
      }
    } catch {
      setBroadcastAlert({ type: 'error', message: 'Network error communicating with broadcast engine.' });
    } finally {
      setSendingBroadcast(false);
    }
  };

  const handleDeleteCustomer = async (c: CustomerRecord) => {
    if (!token) return;
    const targetId = c.custNo && c.custNo !== '—' ? c.custNo : c.id;
    if (
      !confirm(
        `Delete ${c.name} (${c.email} / ${targetId})?\n\nThis will mark the customer Disconnected in the carrier system (if linked) and permanently remove the account from the admin panel.`,
      )
    ) {
      return;
    }

    setDeletingCustomerId(c.id);
    setCustomerActionAlert(null);
    try {
      const res = await fetch(`${API_URL}/api/carrier/customers/${encodeURIComponent(targetId)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCustomers((prev) => prev.filter((item) => item.id !== c.id));
        setCustomerActionAlert({
          type: 'success',
          message: data.message || `Deleted ${c.name} (${targetId}).`,
        });
        await fetchAdminData(true);
      } else {
        setCustomerActionAlert({
          type: 'error',
          message: data.message || 'Failed to delete customer account.',
        });
      }
    } catch {
      setCustomerActionAlert({
        type: 'error',
        message: 'Network error communicating with backend while deleting customer.',
      });
    } finally {
      setDeletingCustomerId(null);
    }
  };

  const handleDeleteSubscriber = async (email: string) => {
    if (!token) return;
    if (!confirm(`Are you sure you want to remove ${email} from the subscriber list?`)) return;

    try {
      const res = await fetch(`${API_URL}/api/newsletter/subscribers/${encodeURIComponent(email)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSubscribers((prev) => prev.filter((s) => s.email !== email));
      } else {
        alert(data.message || 'Failed to remove subscriber.');
      }
    } catch {
      alert('Error connecting to server.');
    }
  };

  if (isLoading || !user || user.role !== 'admin') {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0f1c18', color: '#fff' }}>
        <p>Verifying administrator credentials...</p>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    router.push('/login?portal=admin');
  };

  return (
    <div className={styles.pageContainer}>
      <header className={styles.topBar}>
        <div className={styles.topBarInner}>
          <div className={styles.logoArea}>
            <Link href="/" aria-label="JustMobile Homepage">
              <Image
                src="/brand/logos/justmobile-wordmark-light.svg"
                alt="JustMobile"
                width={140}
                height={31}
                priority
              />
            </Link>
            <span className={styles.adminTag}>ADMIN OPERATIONS CONSOLE</span>
          </div>

          <div className={styles.userMenu}>
            <span style={{ fontSize: '13.5px', color: '#c3d5cb' }}>
              Logged in: <strong>{user.name}</strong> ({user.email})
            </span>
            <Link href="/" className={styles.logoutBtn} style={{ textDecoration: 'none' }}>
              View Live Website
            </Link>
            <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className={styles.mainContent}>
        <div className={styles.headerSection}>
          <h1 className={styles.headerTitle}>System & Subscriber Operations</h1>
          <p className={styles.headerSub}>Manage wholesale subscriber accounts, wholesale carrier lines, and marketing leads.</p>
        </div>

        {/* Tab Navigation */}
        <div className={styles.tabNav}>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'subscribers' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('subscribers')}
          >
            <span>Subscribers & Line Operations</span>
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'marketing' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('marketing')}
          >
            <span>Marketing Leads & Email Broadcast</span>
            {subscribers.length > 0 && <span className={styles.tabBadge}>{subscribers.length}</span>}
          </button>
          <button
            type="button"
            className={`${styles.tabBtn} ${activeTab === 'support' ? styles.tabBtnActive : ''}`}
            onClick={() => setActiveTab('support')}
          >
            <span>Support & Complaints</span>
            {supportCounts.open + supportCounts.inProgress > 0 && (
              <span className={styles.tabBadge}>{supportCounts.open + supportCounts.inProgress}</span>
            )}
          </button>
        </div>

        {/* TAB 1: SUBSCRIBERS REGISTRY */}
        {activeTab === 'subscribers' && (
          <>
            {/* Stats Grid */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Total System Accounts</span>
                <div className={styles.statValue}>{stats?.totalUsers ?? '...'}</div>
              </div>

              <div className={styles.statCard}>
                <span className={styles.statLabel}>Active Customers</span>
                <div className={styles.statValue}>{stats?.totalCustomers ?? '...'}</div>
                <div className={styles.statSub}>Verified Mobile Subscribers</div>
              </div>
            </div>

            {/* Customer Registry Table */}
            <div className={styles.tableCard}>
              <div className={styles.tableHeader}>
                <h2 className={styles.tableTitle}>Registered Customers & Subscribers</h2>
                <button type="button" onClick={() => fetchAdminData(true)} className={styles.refreshBtn}>
                  {loadingData ? 'Refreshing...' : 'Refresh Data'}
                </button>
              </div>

              {customerActionAlert && (
                <div
                  className={customerActionAlert.type === 'success' ? styles.alertSuccess : styles.alertError}
                  style={{ margin: '14px 24px 0' }}
                >
                  {customerActionAlert.message}
                </div>
              )}

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Cust #</th>
                      <th>Subscriber Name</th>
                      <th>Email Address</th>
                      <th>Mobile Number</th>
                      <th>Active Plan / Package</th>
                      <th>Network Status</th>
                      <th>Created At</th>
                      <th>Last Login</th>
                      <th style={{ textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {customers.length === 0 ? (
                      <tr>
                        <td colSpan={9} style={{ textAlign: 'center', padding: '32px', color: '#7e968a' }}>
                          {loadingData ? 'Loading subscribers...' : 'No customer records found.'}
                        </td>
                      </tr>
                    ) : (
                      customers.map((c) => (
                        <tr key={c.id}>
                          <td>
                            <span className={styles.custNoBadge}>{c.custNo || '—'}</span>
                          </td>
                          <td style={{ fontWeight: 600 }}>{c.name}</td>
                          <td>{c.email}</td>
                          <td>{c.phone || '—'}</td>
                          <td>
                            <span className={styles.planBadge}>{c.planName || 'No Active Plan'}</span>
                          </td>
                          <td>
                            <span className={formatStatus(c.lineStatus) === 'Disconnected' ? styles.statusInactiveBadge : styles.statusActiveBadge}>
                              {formatStatus(c.lineStatus)}
                            </span>
                          </td>
                          <td>{new Date(c.createdAt).toLocaleDateString('en-AU')}</td>
                          <td>{c.lastLoginAt ? new Date(c.lastLoginAt).toLocaleTimeString('en-AU') : 'Never'}</td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              type="button"
                              className={styles.deleteSubscriberBtn}
                              disabled={deletingCustomerId === c.id}
                              onClick={() => handleDeleteCustomer(c)}
                            >
                              {deletingCustomerId === c.id ? 'Deleting...' : 'Delete'}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {/* TAB 2: MARKETING LEADS & EMAIL BROADCAST */}
        {activeTab === 'marketing' && (
          <>
            {/* Marketing Stats */}
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Captured Newsletter Leads</span>
                <div className={styles.statValue}>{subscribers.length}</div>
                <div className={styles.statSub}>Registered from Homepage Launch Banner</div>
              </div>

              <div className={styles.statCard}>
                <span className={styles.statLabel}>Email Dispatch Service</span>
                <div className={styles.statValue} style={{ fontSize: '24px', color: '#D5F879' }}>Hostinger SMTP</div>
                <div className={styles.statSub}>Ready for Bulk Broadcasts</div>
              </div>
            </div>

            {/* Broadcast Draft Box & Live Preview */}
            <div className={styles.broadcastGrid}>
              {/* Draft Box */}
              <div className={styles.broadcastCard}>
                <h2 className={styles.cardTitle}>Draft Campaign or Special Offer</h2>
                <p className={styles.cardSub}>
                  Type a subject line and announcement message below. Clicking <strong>Send Broadcast</strong> will email all {subscribers.length} active subscriber{subscribers.length === 1 ? '' : 's'} via Hostinger SMTP.
                </p>

                {/* Quick Templates */}
                <div className={styles.templateRow}>
                  <span className={styles.templateLabel}>Quick Templates:</span>
                  <button type="button" className={styles.templateChip} onClick={() => handleApplyTemplate('deal')}>
                    65GB 5G Deal
                  </button>
                  <button type="button" className={styles.templateChip} onClick={() => handleApplyTemplate('network')}>
                    Coverage Update
                  </button>
                  <button type="button" className={styles.templateChip} onClick={() => handleApplyTemplate('esim')}>
                    eSIM Instant QR
                  </button>
                </div>

                {broadcastAlert && (
                  <div className={broadcastAlert.type === 'success' ? styles.alertSuccess : styles.alertError}>
                    {broadcastAlert.message}
                  </div>
                )}

                <form onSubmit={handleSendBroadcast}>
                  <div className={styles.formGroup}>
                    <label className={styles.inputLabel} htmlFor="broadcast-subject">
                      Email Subject Line
                    </label>
                    <input
                      id="broadcast-subject"
                      type="text"
                      required
                      value={broadcastSubject}
                      onChange={(e) => setBroadcastSubject(e.target.value)}
                      placeholder="e.g. Exclusive Weekend Offer: 65GB for $40"
                      className={styles.adminInput}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.inputLabel} htmlFor="broadcast-message">
                      Offer / Announcement Body
                    </label>
                    <textarea
                      id="broadcast-message"
                      required
                      value={broadcastMessage}
                      onChange={(e) => setBroadcastMessage(e.target.value)}
                      placeholder="Type your message, promotion details, or coupon code here..."
                      className={styles.adminTextarea}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sendingBroadcast || subscribers.length === 0}
                    className={styles.btnSendBroadcast}
                  >
                    {sendingBroadcast ? (
                      <span>Dispatching to Subscribers...</span>
                    ) : (
                      <span>Send to All {subscribers.length} Subscriber{subscribers.length === 1 ? '' : 's'} &rarr;</span>
                    )}
                  </button>
                </form>
              </div>

              {/* Live Preview Box */}
              <div className={styles.previewCard}>
                <h3 className={styles.cardTitle} style={{ fontSize: '16px' }}>Email Subscriber Preview</h3>
                <p className={styles.cardSub}>How recipients will see your announcement:</p>

                <div className={styles.emailPreviewFrame}>
                  <div className={styles.previewHeader}>
                    <div className={styles.previewSender}>From: JustMobile Updates &lt;no-reply@justmobile.com.au&gt;</div>
                    <div className={styles.previewSubject}>{broadcastSubject || '(No subject provided)'}</div>
                  </div>
                  <div className={styles.previewBody}>
                    {broadcastMessage || '(Type a message in the draft box to preview here...)'}
                  </div>
                  <div className={styles.previewFooter}>
                    JustMobile Australia · Less telco. More you.<br/>
                    ABN 48 672 819 204 · JustMobile Pty Ltd
                  </div>
                </div>
              </div>
            </div>

            {/* Subscribers Registry Table */}
            <div className={styles.tableCard}>
              <div className={styles.tableHeader}>
                <h2 className={styles.tableTitle}>Captured Marketing Leads ({subscribers.length})</h2>
                <button type="button" onClick={fetchSubscribers} className={styles.refreshBtn}>
                  {loadingSubscribers ? 'Refreshing...' : 'Refresh Leads'}
                </button>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Subscriber Email Address</th>
                      <th>Origin / Source</th>
                      <th>Status</th>
                      <th>Date Subscribed</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscribers.length === 0 ? (
                      <tr>
                        <td colSpan={5} style={{ textAlign: 'center', padding: '32px', color: '#7e968a' }}>
                          {loadingSubscribers ? 'Loading leads...' : 'No marketing emails captured yet. Test from the homepage bottom banner!'}
                        </td>
                      </tr>
                    ) : (
                      subscribers.map((s) => (
                        <tr key={s.id || s.email}>
                          <td style={{ fontWeight: 600, color: '#ffffff' }}>{s.email}</td>
                          <td>
                            <span style={{ fontSize: '12px', color: '#9cb5a8' }}>{s.source || 'Launch Banner'}</span>
                          </td>
                          <td>
                            <span className={styles.statusActiveBadge}>Active</span>
                          </td>
                          <td>{new Date(s.createdAt).toLocaleDateString('en-AU', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                          <td>
                            <button
                              type="button"
                              onClick={() => handleDeleteSubscriber(s.email)}
                              className={styles.deleteSubscriberBtn}
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Broadcast History Table */}
            {broadcastHistory.length > 0 && (
              <div className={styles.tableCard} style={{ marginTop: '24px' }}>
                <div className={styles.tableHeader}>
                  <h2 className={styles.tableTitle}>Recent Broadcast History</h2>
                </div>
                <div className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Subject Line</th>
                        <th>Sent To</th>
                        <th>Delivered Status</th>
                        <th>Dispatched At</th>
                      </tr>
                    </thead>
                    <tbody>
                      {broadcastHistory.map((h) => (
                        <tr key={h.id}>
                          <td style={{ fontWeight: 600 }}>{h.subject}</td>
                          <td>{h.sentCount} of {h.targetCount}</td>
                          <td>
                            <span className={styles.statusActiveBadge}>Delivered</span>
                          </td>
                          <td>{new Date(h.sentAt).toLocaleString('en-AU')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* TAB 3: SUPPORT & COMPLAINTS */}
        {activeTab === 'support' && (
          <>
            <div className={styles.supportStatsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statLabel}>Open / Active Cases</span>
                <div className={styles.statValue}>{supportCounts.open + supportCounts.inProgress}</div>
                <div className={styles.statSub}>{supportCounts.open} Open · {supportCounts.inProgress} In Progress</div>
              </div>

              <div className={styles.statCard}>
                <span className={styles.statLabel}>Urgent Escalations</span>
                <div className={styles.statValue} style={{ color: supportCounts.urgentOpen > 0 ? '#fca5a5' : '#D5F879' }}>
                  {supportCounts.urgentOpen}
                </div>
                <div className={styles.statSub}>ACMA 2-Business-Day Priority</div>
              </div>

              <div className={styles.statCard}>
                <span className={styles.statLabel}>Total Logged Cases</span>
                <div className={styles.statValue}>{supportCounts.total}</div>
                <div className={styles.statSub}>{supportCounts.resolved} Resolved</div>
              </div>
            </div>

            <div className={styles.tableCard}>
              <div className={styles.tableHeader}>
                <div>
                  <h2 className={styles.tableTitle}>Complaints, Support Tickets &amp; Bill Queries</h2>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {(['ALL', 'OPEN', 'IN_PROGRESS', 'RESOLVED'] as const).map((statusOption) => (
                    <button
                      key={statusOption}
                      type="button"
                      className={`${styles.filterChip} ${supportFilter === statusOption ? styles.filterChipActive : ''}`}
                      onClick={() => setSupportFilter(statusOption)}
                    >
                      {statusOption === 'IN_PROGRESS' ? 'In Progress' : statusOption === 'ALL' ? 'All' : statusOption}
                    </button>
                  ))}
                  <button type="button" onClick={fetchSupportCases} className={styles.refreshBtn}>
                    {loadingSupportCases ? 'Refreshing...' : 'Refresh Cases'}
                  </button>
                </div>
              </div>

              <div className={styles.tableWrapper}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Ref #</th>
                      <th>Type</th>
                      <th>Customer</th>
                      <th>Summary &amp; Details</th>
                      <th>Status</th>
                      <th>Logged</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {supportCases.filter((c) => supportFilter === 'ALL' || c.status === supportFilter).length === 0 ? (
                      <tr>
                        <td colSpan={7} style={{ textAlign: 'center', padding: '32px', color: '#7e968a' }}>
                          {loadingSupportCases ? 'Loading support cases...' : 'No support cases match this filter.'}
                        </td>
                      </tr>
                    ) : (
                      supportCases
                        .filter((c) => supportFilter === 'ALL' || c.status === supportFilter)
                        .map((c) => (
                          <tr key={`${c.collection}-${c.referenceNumber}`}>
                            <td>
                              <span className={styles.custNoBadge}>{c.referenceNumber}</span>
                            </td>
                            <td>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-start' }}>
                                <span className={styles.planBadge}>
                                  {c.caseType.replace(/_/g, ' ').toUpperCase()}
                                </span>
                                {c.urgent && <span className={styles.urgentBadge}>URGENT</span>}
                                {c.restricted && (
                                  <span
                                    style={{
                                      display: 'inline-block',
                                      padding: '2px 8px',
                                      borderRadius: '999px',
                                      fontSize: '10.5px',
                                      fontWeight: 800,
                                      letterSpacing: '0.06em',
                                      background: '#7f1d1d',
                                      color: '#fecaca',
                                      border: '1px solid #ef4444',
                                    }}
                                  >
                                    RESTRICTED
                                  </span>
                                )}
                              </div>
                            </td>
                            <td>
                              <div style={{ fontWeight: 600 }}>{c.contactName || (c.custNo ? `Cust #${c.custNo}` : 'Guest')}</div>
                              <div style={{ fontSize: '12px', color: '#9cb5a8' }}>
                                {c.doNotContactAccountDetails ? 'Suppressed (safe channel only)' : c.contactEmail || '—'}
                                {c.custNo ? ` · #${c.custNo}` : ''}
                              </div>
                              {c.doNotContactAccountDetails && (
                                <div style={{ fontSize: '11.5px', color: '#fca5a5', fontWeight: 700, marginTop: '4px' }}>
                                  DO NOT contact account email/phone
                                </div>
                              )}
                              {c.safeContactChannel && (
                                <div style={{ fontSize: '12px', color: '#D5F879', marginTop: '3px' }}>
                                  Safe channel: {c.safeContactChannel}
                                  {c.safeContactTime ? ` (${c.safeContactTime})` : ''}
                                </div>
                              )}
                            </td>
                            <td style={{ maxWidth: '340px' }}>
                              <div style={{ lineHeight: 1.45, color: '#ffffff' }}>{c.summary}</div>
                              {c.invoiceId && (
                                <div style={{ fontSize: '12px', color: '#9cb5a8', marginTop: '4px' }}>
                                  Invoice: {c.invoiceId}{c.category ? ` · ${c.category}` : ''}
                                </div>
                              )}
                              {c.desiredOutcome && (
                                <div style={{ fontSize: '12px', color: '#9cb5a8', marginTop: '4px' }}>
                                  Desired outcome: {c.desiredOutcome}
                                </div>
                              )}
                            </td>
                            <td>
                              <span
                                className={
                                  c.status === 'RESOLVED'
                                    ? styles.statusActiveBadge
                                    : c.status === 'IN_PROGRESS'
                                      ? styles.statusProgressBadge
                                      : styles.statusOpenBadge
                                }
                              >
                                {c.status === 'IN_PROGRESS' ? 'In Progress' : c.status}
                              </span>
                            </td>
                            <td style={{ whiteSpace: 'nowrap' }}>
                              {new Date(c.createdAt).toLocaleDateString('en-AU')}
                            </td>
                            <td>
                              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                {c.status === 'OPEN' && (
                                  <button
                                    type="button"
                                    disabled={updatingCaseRef === c.referenceNumber}
                                    onClick={() => handleUpdateSupportCaseStatus(c, 'IN_PROGRESS')}
                                    className={styles.caseActionBtn}
                                  >
                                    In Progress
                                  </button>
                                )}
                                {c.status !== 'RESOLVED' && (
                                  <button
                                    type="button"
                                    disabled={updatingCaseRef === c.referenceNumber}
                                    onClick={() => handleUpdateSupportCaseStatus(c, 'RESOLVED')}
                                    className={styles.caseResolveBtn}
                                  >
                                    Resolve
                                  </button>
                                )}
                                {c.status === 'RESOLVED' && (
                                  <button
                                    type="button"
                                    disabled={updatingCaseRef === c.referenceNumber}
                                    onClick={() => handleUpdateSupportCaseStatus(c, 'OPEN')}
                                    className={styles.caseActionBtn}
                                  >
                                    Reopen
                                  </button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
