import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const isStaging =
    Boolean(process.env.VERCEL_ENV) && process.env.VERCEL_ENV !== 'production';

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
