'use client';

import React from 'react';
import { trackWhatsAppClick } from '@/lib/analytics';

interface TrackedWhatsAppLinkProps {
  app: string;
  source: string;
  message: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}

export function TrackedWhatsAppLink({
  app,
  source,
  message,
  className,
  children,
  ariaLabel,
}: TrackedWhatsAppLinkProps) {
  const href = `https://wa.me/918796802120?text=${encodeURIComponent(message)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(app, source)}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}
