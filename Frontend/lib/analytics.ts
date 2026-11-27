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
    // GA4 gtag (pushes to dataLayer internally without duplicating custom GTM events)
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', eventName, params);
    } else if (Array.isArray((window as any).dataLayer)) {
      (window as any).dataLayer.push({
        event: eventName,
        ...params,
      });
    }

    // Optional Meta Pixel standard event mapping (fires only if real Pixel ID is active)
    if (typeof (window as any).fbq === 'function') {
      if (eventName === 'host_form_submit' || eventName === 'agent_form_submit') {
        (window as any).fbq('track', 'Lead', { content_name: eventName, app: params.app || 'general' });
      } else if (eventName === 'whatsapp_click') {
        (window as any).fbq('track', 'Contact', { app: params.app || 'general', source: params.source || 'button' });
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
    category: 'Lead Generation',
    label: 'Host Application Submitted',
    ...data,
  });
}

export function trackAgentFormSubmit(data?: Record<string, any>) {
  const appParam = normalizeAppParameter(data?.app || data?.targetApp || data?.platform || 'general');
  trackEvent('agent_form_submit', {
    app: appParam,
    category: 'Lead Generation',
    label: 'Agent Application Submitted',
    ...data,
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
