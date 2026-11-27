import Image from 'next/image';
import { Star } from 'lucide-react';
import { getMediaUrl } from '@/lib/strapi/client';

interface Props {
  data?: any;
}

// Distinct uploaded creator portraits so no two testimonials ever reuse the same photo
const UNIQUE_TESTIMONIAL_AVATARS = [
  'https://api.livengage.com/uploads/Livengage_image_2_4b495506a0.jpg',
  'https://api.livengage.com/uploads/Livengage_image_3_9e73349229.jpg',
  'https://api.livengage.com/uploads/Livengage_image_9_1458cedbf6.jpg',
  'https://api.livengage.com/uploads/Livengage_image_10_49d871d8a0.png',
  'https://api.livengage.com/uploads/Livengage_image_8_e4b5df434b.jpg',
];

function buildDescriptiveAlt(author?: string, role?: string, rawAlt?: string): string {
  const cleanAuthor = (author || 'Livengage Creator').trim();
  const cleanRole = (role || 'Live Streaming Creator').replace(/[\u{1F1E6}-\u{1F1FF}]/gu, '').trim();
  const trimmedAlt = (rawAlt || '').trim();
  const isGeneric =
    !trimmedAlt ||
    /^(verified host|agency lead|host|agent|avatar|testimonial author|creator)\b/i.test(trimmedAlt) ||
    trimmedAlt === cleanAuthor ||
    trimmedAlt === (role || '').trim();
  if (!isGeneric) return trimmedAlt;
  return `${cleanAuthor}, ${cleanRole} sharing a Livengage creator story`;
}

export function Testimonials({ data: propsData }: Props) {
  const data = propsData as any;
  if (!data || !data.testimonials || data.testimonials.length === 0) return null;

  const usedAvatarUrls = new Set<string>();

  return (
    <section className="py-[80px] bg-surface-container-lowest mesh-gradient dark:!bg-none dark:bg-transparent relative">
      <div className="hidden dark:block absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 mix-blend-overlay"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16 relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant dark:glass-card dark:border-none mb-4">
            <span className="text-[12px] font-bold uppercase tracking-widest text-primary dark:text-on-surface-variant">
              {data?.badge || 'SUCCESS STORIES'}
            </span>
          </div>
          <h2 className="font-display-md text-display-md text-on-surface dark:text-white">
            {data.heading || 'What Our Creators Say'}
          </h2>
        </div>
        <div
          className="flex overflow-x-auto snap-x snap-mandatory gap-8 pb-8 -mx-4 px-4 sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {data.testimonials.map((testimonial: any, idx: number) => {
            // Sanitize names per Section 3.4
            const sanitizedQuote = (testimonial.quote || '')
              .replace(/\bPoppo Live\b/g, 'Vone App (Poppo Live)')
              .replace(/\bChamet\b/g, 'Chill Chat (Chamet)');

            const rawAvatarUrl = testimonial.avatar?.src?.url
              ? (getMediaUrl(testimonial.avatar.src.url) as string)
              : '';
            let resolvedAvatarUrl = rawAvatarUrl;
            if (!resolvedAvatarUrl || usedAvatarUrls.has(resolvedAvatarUrl)) {
              const fallback = UNIQUE_TESTIMONIAL_AVATARS.find((u) => !usedAvatarUrls.has(u));
              resolvedAvatarUrl = fallback || UNIQUE_TESTIMONIAL_AVATARS[idx % UNIQUE_TESTIMONIAL_AVATARS.length];
            }
            usedAvatarUrls.add(resolvedAvatarUrl);

            const descriptiveAlt = buildDescriptiveAlt(
              testimonial.author,
              testimonial.role,
              testimonial.avatar?.alt
            );

            return (
              <div
                key={idx}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333333%-1.33rem)] shrink-0 snap-center glass-card p-8 rounded-xl flex flex-col gap-6 reveal-on-scroll border border-outline-variant dark:border-white/10 dark:hover:border-secondary-container/50 transition-colors"
              >
                <div className="flex text-primary dark:text-secondary-container dark:drop-shadow-[0_0_8px_rgba(218,38,118,0.8)]" aria-label={`${testimonial.rating || 5} out of 5 stars`}>
                  {Array.from({ length: testimonial.rating || 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-on-surface-variant italic leading-relaxed">
                  &ldquo;{sanitizedQuote}&rdquo;
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  {resolvedAvatarUrl ? (
                    <img
                      alt={descriptiveAlt}
                      width={48}
                      height={48}
                      loading="lazy"
                      className="w-12 h-12 rounded-full object-cover border border-outline-variant dark:border-white/20"
                      src={resolvedAvatarUrl}
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-primary-container/50 dark:bg-secondary-container/20 border border-primary/30 dark:border-secondary-container/30 flex items-center justify-center text-primary dark:text-secondary-container font-bold">
                      {testimonial.author ? testimonial.author.substring(0, 2).toUpperCase() : 'LE'}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-on-surface dark:text-white">
                      {testimonial.author}
                    </p>
                    <p className="text-xs font-label-md text-primary dark:text-secondary-container uppercase tracking-widest">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-center text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
          Income Disclaimer: Creator and agency earnings vary based on individual streaming hours, audience engagement, and platform gifting rules. Stories above reflect individual experiences; Livengage does not guarantee fixed monthly income. Registration is 100% free.
        </p>
      </div>
    </section>
  );
}
