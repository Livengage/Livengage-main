'use client';

/**
 * GA4, GTM, and optional Meta Pixel conversion event tracking
 * Audit Section 3.7 & Phase 5:
 * host_form_submit, agent_form_submit, whatsapp_click, invite_link_click
 * fire with an app parameter (chill_chat, vone, niki, bigo) and deduplication guard.
 */

export type TrackedApp = 'chill_chat' | 'vone' | 'niki' | 'bigo' | 'other' | 'general';

const recentEvents = new Map<string, number>();

export function normalizeAppParameter(app?: string): TrackedApp {
  if (!app) return 'general';
  const lower = app.toLowerCase();
  if (lower.includes('chill') || lower.includes('chamet')) return 'chill_chat';
  if (lower.includes('vone') || lower.includes('poppo')) return 'vone';
  if (lower.includes('niki')) return 'niki';
  if (lower.includes('bigo')) return 'bigo';
  return 'other';
}

export function trackEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;

  // Prevent duplicate event firing within 500ms for the same event + app
  const dedupeKey = `${eventName}:${params.app || 'general'}:${params.source || ''}`;
  const now = Date.now();
  const lastFired = recentEvents.get(dedupeKey) || 0;
  if (now - lastFired < 500) return;
  recentEvents.set(dedupeKey, now);

  try {
    // 1. Push explicit custom event object to GTM dataLayer so GTM Preview & custom event triggers fire reliably
    const win = window as any;
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: eventName,
      ...params,
    });

    // 2. Also send directly to GA4 gtag when available
    if (typeof win.gtag === 'function') {
      win.gtag('event', eventName, params);
    }

    // 3. Optional Meta Pixel standard event mapping (fires only if real Pixel ID is active)
    if (typeof win.fbq === 'function') {
      if (eventName === 'host_form_submit' || eventName === 'agent_form_submit' || eventName === 'registration_submit') {
        win.fbq('track', 'Lead', { content_name: eventName, app: params.app || 'general' });
      } else if (eventName === 'whatsapp_click') {
        win.fbq('track', 'Contact', { app: params.app || 'general', source: params.source || 'button' });
      }
    }
  } catch {
    // Analytics must never interrupt user actions
  }
}

export function trackHostFormSubmit(data?: Record<string, any>) {
  const appParam = normalizeAppParameter(data?.app || data?.targetApp || data?.platform);
  trackEvent('host_form_submit', {
    app: appParam,
    registration_type: 'host',
    category: 'Lead Generation',
    label: 'Host Application Submitted',
    ...data,
  });
  trackEvent('registration_submit', {
    app: appParam,
    registration_type: 'host',
    category: 'Lead Generation',
    label: 'Host Registration Completed',
  });
}

export function trackAgentFormSubmit(data?: Record<string, any>) {
  const appParam = normalizeAppParameter(data?.app || data?.targetApp || data?.platform || 'general');
  trackEvent('agent_form_submit', {
    app: appParam,
    registration_type: 'agent',
    category: 'Lead Generation',
    label: 'Agent Application Submitted',
    ...data,
  });
  trackEvent('registration_submit', {
    app: appParam,
    registration_type: 'agent',
    category: 'Lead Generation',
    label: 'Agent Registration Completed',
  });
}

export function trackWhatsAppClick(appOrSource?: string, explicitSource?: string) {
  const appParam = normalizeAppParameter(appOrSource);
  const source =
    explicitSource ||
    (appOrSource && !['chill_chat', 'vone', 'niki', 'bigo'].includes(appParam)
      ? appOrSource
      : 'floating_button');
  trackEvent('whatsapp_click', {
    app: appParam,
    source,
    category: 'Engagement',
    label: `WhatsApp Chat Started (${source} - ${appParam})`,
  });
}

export function trackInviteLinkClick(appName: string = 'vone', targetUrl?: string) {
  const appParam = normalizeAppParameter(appName);
  trackEvent('invite_link_click', {
    app: appParam,
    category: 'Outbound Referral',
    label: `App Partner Link Clicked (${appParam})`,
    target_url: targetUrl || '',
  });
}
