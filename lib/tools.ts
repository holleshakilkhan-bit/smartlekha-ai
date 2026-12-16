export const TOOLS = [
  { key: 'facebook-caption',    icon: '📘', bn: 'ফেসবুক ক্যাপশন',      en: 'Facebook Caption Generator',
    system: 'Write 5 engaging Facebook captions in the requested language with emojis and hashtags. Bangladeshi audience.' },
  { key: 'product-description', icon: '🛍️', bn: 'পণ্যের বিবরণ',        en: 'Product Description Generator',
    system: 'Write a persuasive e-commerce product description with benefits, features and a call to action. Prices in BDT if given.' },
  { key: 'youtube-script',      icon: '🎬', bn: 'ইউটিউব স্ক্রিপ্ট',    en: 'YouTube Script Generator',
    system: 'Write a YouTube video script with hook, intro, main points with timestamps, and outro with subscribe CTA.' },
  { key: 'facebook-ads',        icon: '📣', bn: 'ফেসবুক বিজ্ঞাপন',     en: 'Facebook Ads Copy Generator',
    system: 'Write 3 Facebook ad copies: primary text, headline and CTA. Focus on Bangladeshi customers, price in BDT.' },
  { key: 'blog-writer',         icon: '✍️', bn: 'ব্লগ লেখক',           en: 'AI Blog Writer',
    system: 'Write an SEO-friendly blog article with title, headings, intro, body and conclusion.' },
  { key: 'translator',          icon: '🌐', bn: 'অনুবাদক',             en: 'Bengali English Translator',
    system: 'Translate accurately between Bengali and English. Output only the translation, natural and fluent.' },
  { key: 'cv-writer',           icon: '📄', bn: 'সিভি লেখক',           en: 'AI CV Writer',
    system: 'Write a professional CV/resume in clean sections: summary, skills, experience, education. Bangladeshi job market.' },
  { key: 'chat',                icon: '💬', bn: 'এআই চ্যাট',           en: 'AI Chat Assistant',
    system: 'You are SmartLekha AI, a helpful assistant for Bangladeshi users. Reply in the language the user writes in (Bengali or English).' },
] as const;
export type ToolKey = (typeof TOOLS)[number]['key'];
