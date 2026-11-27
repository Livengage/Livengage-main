import { MetadataRoute } from 'next';
import { headers } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hdrs = await headers();
  const host = (hdrs.get('host') || '').toLowerCase().split(':')[0];
  const isStaging =
    host.endsWith('.vercel.app') ||
    (Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production');

  if (isStaging) {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/preview/', '/applications/', '/_next/'],
      },
    ],
    sitemap: 'https://www.livengage.com/sitemap.xml',
    host: 'https://www.livengage.com',
  };
}
