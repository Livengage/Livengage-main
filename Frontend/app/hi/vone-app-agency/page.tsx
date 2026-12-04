import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, MessageCircle, ShieldAlert } from 'lucide-react';
import { BreadcrumbJsonLd, FaqJsonLd, HowToJsonLd } from '@/components/JsonLd';
import { TrackedWhatsAppLink } from '@/components/TrackedWhatsAppLink';
import { TrackedInviteLink } from '@/components/TrackedInviteLink';
import { VONE_LINKS } from '@/constants/site-stats';

const FAQS = [
  {
    question: 'Vone App kya hai aur kya yeh Poppo Live ka India version hai?',
    answer:
      'हाँ, Vone App भारत में Poppo Live लाइव स्ट्रीमिंग नेटवर्क का आधिकारिक इंडियन वर्जन है। भारतीय होस्ट्स Vone App पर सोलो लाइव, पार्टी रूम्स और PK बैटल्स के जरिए वर्चुअल पॉइंट्स कमाते हैं और UPI या बैंक अकाउंट में साप्ताहिक भुगतान प्राप्त करते हैं।',
  },
  {
    question: 'Vone App se paise kaise kamaye?',
    answer:
      'Vone App पर होस्ट्स लाइव स्ट्रीम के दौरान दर्शकों से मिलने वाले वर्चुअल गिफ्ट्स, मल्टी-सीट पार्टी रूम्स, PK बैटल इवेंट्स और दैनिक लाइव टास्क्स से पॉइंट्स कमाते हैं। प्लेटफॉर्म नियम के अनुसार 10,000 पॉइंट्स $1 USD के बराबर होते हैं और 1,00,000 पॉइंट्स ($10) पूरे होने पर विड्रॉल किया जा सकता है।',
  },
  {
    question: 'क्या Livengage Vone App एजेंसी जॉइन करने की कोई फीस है?',
    answer:
      'बिल्कुल नहीं। Livengage के माध्यम से Vone App होस्ट या सब-एजेंट बनना 100% मुफ्त है। कोई रजिस्ट्रेशन शुल्क, ट्रेनिंग फीस या सिक्योरिटी डिपॉजिट नहीं लिया जाता। यदि कोई फीस मांगे तो तुरंत हमारी सपोर्ट टीम को बताएं।',
  },
  {
    question: 'भारत में Vone App की पेमेंट कैसे और कब आती है?',
    answer:
      'जब आपके Vone वॉलेट में न्यूनतम विड्रॉल बैलेंस पूरा हो जाता है, तो आप सीधे अपने वेरिफाइड UPI ID (PhonePe, Google Pay, Paytm), IMPS/NEFT भारतीय बैंक खाते या Epay के माध्यम से साप्ताहिक आधार पर भुगतान प्राप्त कर सकते हैं।',
  },
  {
    question: 'क्या नए होस्ट्स बिना किसी अनुभव के Vone App पर जुड़ सकते हैं?',
    answer:
      'हाँ, इसके लिए पहले से फॉलोअर्स या अनुभव की आवश्यकता नहीं है। Livengage की टीम आपको कैमरा सेटअप, लाइटिंग, फेस वेरिफिकेशन और पहले हफ्ते की स्ट्रीमिंग रणनीति के लिए 1-ऑन-1 मार्गदर्शन प्रदान करती है।',
  },
  {
    question: 'Vone App पर सब-एजेंट (Agency Partner) कैसे बनें?',
    answer:
      'यदि आप 5 या अधिक सक्रिय होस्ट्स की टीम बना सकते हैं और उनका मार्गदर्शन कर सकते हैं, तो आप Livengage के साथ फ्री में Vone सब-एजेंट बन सकते हैं। एजेंट कमीशन सीधे प्लेटफॉर्म द्वारा दिया जाता है, होस्ट की कमाई से नहीं काटा जाता।',
  },
];

const STEPS = [
  { name: 'Livengage पर फ्री आवेदन भरें', text: 'Become a Host फॉर्म में अपना नाम, WhatsApp नंबर और Vone App चुनकर सबमिट करें।' },
  { name: 'आधिकारिक Vone App इंस्टॉल करें', text: 'हमारे कोऑर्डिनेटर द्वारा दिए गए सुरक्षित लिंक से ऐप डाउनलोड करें और प्रोफाइल बनाएं।' },
  { name: 'फेस वेरिफिकेशन और एजेंसी बाइंडिंग', text: 'ऐप के भीतर फेस ऑथेंटिकेशन पूरा करें और Livengage एजेंसी ID लिंक करें।' },
  { name: 'लाइव आएं और UPI/बैंक सेटअप करें', text: 'शाम के पीक आवर्स में नियमित स्ट्रीम करें और वेरिफाइड वॉलेट से साप्ताहिक भुगतान पाएं।' },
];

export const metadata: Metadata = {
  title: 'Vone App Agency India: Vone App Se Paise Kaise Kamaye | Livengage',
  description:
    'Vone App (Poppo Live India) पर होस्ट या एजेंट बनें। Vone App से पैसे कैसे कमाएं, UPI और बैंक पेआउट, फ्री रजिस्ट्रेशन और 24/7 हिंदी सपोर्ट।',
  alternates: {
    canonical: 'https://www.livengage.com/hi/vone-app-agency',
    languages: {
      'hi-IN': 'https://www.livengage.com/hi/vone-app-agency',
      'en-IN': 'https://www.livengage.com/vone-app-agency',
      en: 'https://www.livengage.com/vone-app-agency',
      'x-default': 'https://www.livengage.com/vone-app-agency',
    },
  },
  openGraph: {
    title: 'Vone App Agency India: Vone App Se Paise Kaise Kamaye | Livengage',
    description:
      'Vone App (Poppo Live India) पर होस्ट या एजेंट बनें। फ्री रजिस्ट्रेशन, UPI और बैंक पेआउट की पूरी जानकारी।',
    url: 'https://www.livengage.com/hi/vone-app-agency',
    siteName: 'Livengage',
    images: [{ url: '/og/vone-app-agency.png', width: 1200, height: 630 }],
    locale: 'hi_IN',
    type: 'website',
  },
};

export default function HindiVoneAppAgencyPage() {
  return (
    <div className="bg-background text-on-background min-h-screen pt-28 pb-20 overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: 'होम', url: '/hi' },
          { name: 'Vone App Agency', url: '/hi/vone-app-agency' },
        ]}
      />
      <HowToJsonLd name="Vone App होस्ट रजिस्ट्रेशन प्रक्रिया" steps={STEPS} />
      <FaqJsonLd faqs={FAQS} />

      <section className="px-6 md:px-12 max-w-5xl mx-auto py-12 space-y-12">
        <div className="text-center space-y-5">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            Vone App (Poppo Live India) · हिंदी गाइड
          </span>
          <h1 className="font-display-lg text-3xl md:text-5xl font-black text-on-surface dark:text-white leading-tight">
            Vone App Agency India: <span className="text-gradient">Vone App Se Paise Kaise Kamaye</span>
          </h1>
          <p className="text-on-surface-variant text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Vone App भारत में Poppo Live का आधिकारिक और सुरक्षित लाइव स्ट्रीमिंग प्लेटफॉर्म है। Livengage के साथ फ्री में वेरिफाइड होस्ट या सब-एजेंट बनकर सोलो लाइव, पार्टी रूम्स और PK बैटल्स के जरिए साप्ताहिक UPI व बैंक पेआउट प्राप्त करें।
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/become-a-host"
              className="btn-gradient px-8 py-4 rounded-full text-white font-bold inline-flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Join via Livengage (फ्री आवेदन)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <TrackedWhatsAppLink
              app="vone"
              source="hi_vone_agency"
              message="नमस्ते Livengage! मुझे Vone App (Poppo Live) पर होस्ट या एजेंट बनना है।"
              className="px-8 py-4 rounded-full border-2 border-[#25D366]/60 bg-[#25D366]/10 text-[#128C7E] dark:text-[#4ade80] font-bold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp पर हिंदी सहायता</span>
            </TrackedWhatsAppLink>
            <TrackedInviteLink
              app="vone"
              href={VONE_LINKS.hostInviteUrl}
              className="px-7 py-4 rounded-full border border-primary/40 bg-primary/10 text-primary font-bold inline-flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors"
            >
              <span>Vone Host Invite Link</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </TrackedInviteLink>
            <TrackedInviteLink
              app="vone"
              href={VONE_LINKS.agentDownloadUrl}
              className="px-7 py-4 rounded-full border border-secondary/40 bg-secondary/10 text-secondary font-bold inline-flex items-center justify-center gap-2 hover:bg-secondary/20 transition-colors"
            >
              <span>Vone Agent / App Download</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </TrackedInviteLink>
          </div>
          <p className="text-xs text-on-surface-variant">
            English version:{' '}
            <Link href="/vone-app-agency" className="text-primary font-bold underline">
              Vone App (Poppo Live) Agency India
            </Link>
          </p>
        </div>

        <article className="glass-card p-8 md:p-10 rounded-3xl border border-outline-variant/30 space-y-6">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            Vone App Kya Hai और होस्ट्स कैसे कमाई करते हैं?
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            भारत में Poppo Live को <strong>Vone App</strong> के नाम से जाना जाता है। इस ऐप पर 18 वर्ष से अधिक उम्र के भारतीय क्रिएटर्स अपने स्मार्टफोन से लाइव ब्रॉडकास्टिंग, ग्रुप वॉइस/वीडियो पार्टी रूम्स और फ्रेंडली PK मुकाबलों में भाग लेते हैं। दर्शक इन-ऐप कॉइन्स खरीदकर अपने पसंदीदा होस्ट्स को वर्चुअल गिफ्ट्स भेजते हैं, जो तुरंत होस्ट वॉलेट में <strong>पॉइंट्स (Points)</strong> के रूप में जुड़ जाते हैं।
          </p>
          <p className="text-on-surface-variant leading-relaxed">
            प्लेटफॉर्म के मानक नियम के अनुसार <strong>10,000 पॉइंट्स = $1 USD</strong> होते हैं। जैसे ही आपके वॉलेट में 1,00,000 पॉइंट्स ($10) पूरे होते हैं, आप भारतीय बैंक खाते (IMPS/NEFT), UPI या Epay के माध्यम से भुगतान निकाल सकते हैं।
          </p>
          <ul className="space-y-3 pt-2">
            {[
              '100% फ्री एजेंसी रजिस्ट्रेशन — कोई जॉइनिंग या ट्रेनिंग फीस नहीं',
              'वेरिफाइड होस्ट बैज और 24 घंटे के भीतर एजेंसी ID बाइंडिंग',
              'सीधे UPI (PhonePe, Google Pay, Paytm) और बैंक ट्रांसफर में साप्ताहिक भुगतान',
              'नए होस्ट्स के लिए हिंदी में 1-ऑन-1 लाइटिंग, कैमरा और स्ट्रीमिंग ट्रेनिंग',
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm md:text-base text-on-surface-variant">
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>

        <section className="space-y-6">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            Vone App Agency Registration Kaise Kare (4 आसान चरण)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {STEPS.map((s, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30 space-y-2">
                <span className="inline-flex w-9 h-9 rounded-xl btn-gradient text-white font-black items-center justify-center text-sm">
                  0{i + 1}
                </span>
                <h3 className="font-bold text-lg text-on-surface dark:text-white">{s.name}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-display-md text-2xl md:text-3xl font-bold text-on-surface dark:text-white">
            अक्सर पूछे जाने वाले सवाल (Vone App FAQs)
          </h2>
          {FAQS.map((f, i) => (
            <div key={i} className="glass-card p-6 rounded-2xl border border-outline-variant/30">
              <h3 className="font-bold text-lg text-on-surface dark:text-white mb-2">{f.question}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/hi/blog/vone-app-kya-hai" className="text-primary underline">
            पढ़ें: Vone App Kya Hai और इससे पैसे कैसे कमाएं?
          </Link>
          <Link href="/hi/chill-chat-agency" className="text-primary underline">
            देखें: Chill Chat (Chamet) Agency India गाइड
          </Link>
          <Link href="/earning-apps" className="text-primary underline">
            सभी Live Earning Apps की तुलना करें
          </Link>
        </div>

        <div className="p-5 rounded-2xl bg-surface-container/60 dark:bg-white/5 border border-outline-variant/40 flex items-start gap-3 text-xs md:text-sm text-on-surface-variant">
          <ShieldAlert className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            आय अस्वीकरण (Income Disclaimer): लाइव स्ट्रीमिंग से होने वाली कमाई आपके स्ट्रीमिंग समय, दर्शकों की सहभागिता और वर्चुअल गिफ्ट्स पर निर्भर करती है। Livengage किसी निश्चित मासिक वेतन की गारंटी नहीं देता; हमारी एजेंसी सेवाएं और रजिस्ट्रेशन 100% मुफ्त हैं।
          </p>
        </div>
      </section>
    </div>
  );
}
