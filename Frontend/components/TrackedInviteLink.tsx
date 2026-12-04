'use client';

import React from 'react';
import { trackInviteLinkClick } from '@/lib/analytics';

interface TrackedInviteLinkProps {
  app?: string;
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

/**
 * External invite/download link with GA4/GTM invite_link_click tracking.
 */
export function TrackedInviteLink({
  app = 'vone',
  href,
  className,
  children,
  ariaLabel,
}: TrackedInviteLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackInviteLinkClick(app, href)}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
