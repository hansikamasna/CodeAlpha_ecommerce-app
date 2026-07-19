import { MessageCircle, Mail, Instagram } from 'lucide-react';

export const AboutPage = () => (
  <div className="pt-16 min-h-screen">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
      <div className="mb-12">
        <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Our Story</p>
        <h1 className="font-display text-5xl font-bold leading-tight">
          est.<br />thrift.<br /><em>repeat.</em>
        </h1>
      </div>

      <div className="prose prose-sm max-w-none space-y-6 text-gray-600 leading-relaxed">
        <p>
          RidRip was born out of a simple belief — great style shouldn't cost the earth, and the best
          pieces already exist, waiting to be rediscovered.
        </p>
        <p>
          We curate pre-loved fashion from across the country, hand-picking each piece for quality,
          condition, and style. Every item on RidRip is inspected, graded, and priced honestly.
        </p>
        <p>
          We're based in Hyderabad, India — and we believe thrift is the future of fashion.
          The most sustainable garment is the one that already exists.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-16 text-center border-t border-gray-100 pt-12">
        {[
          { value: '500+', label: 'Items Listed' },
          { value: '100%', label: 'Authenticated' },
          { value: '48hr', label: 'Avg Dispatch' },
        ].map(({ value, label }) => (
          <div key={label}>
            <p className="font-display text-4xl font-bold">{value}</p>
            <p className="text-xs tracking-widest uppercase text-gray-400 mt-2">{label}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const ContactPage = () => {
  const WHATSAPP = import.meta.env.VITE_WHATSAPP_NUMBER || '919999999999';

  return (
    <div className="pt-16 min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <div className="mb-12">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-2">Get in Touch</p>
          <h1 className="font-display text-4xl font-bold">Contact Us</h1>
          <p className="text-gray-400 text-sm mt-3 leading-relaxed">
            We're a small team and we love hearing from you. Reach out for orders, queries, or just to say hi.
          </p>
        </div>

        <div className="space-y-6">
          <a
            href={`https://wa.me/${WHATSAPP}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 border border-gray-100 p-6 hover:border-black transition-colors group"
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center flex-shrink-0">
              <MessageCircle size={18} />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase font-medium mb-1">WhatsApp</p>
              <p className="text-sm text-gray-400">Chat with us directly for the fastest response</p>
            </div>
          </a>

          <a
            href="mailto:hello@ridrip.in"
            className="flex items-center gap-4 border border-gray-100 p-6 hover:border-black transition-colors"
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center flex-shrink-0">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase font-medium mb-1">Email</p>
              <p className="text-sm text-gray-400">hello@ridrip.in</p>
            </div>
          </a>

          <a
            href="https://instagram.com/ridrip"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 border border-gray-100 p-6 hover:border-black transition-colors"
          >
            <div className="w-10 h-10 bg-black text-white flex items-center justify-center flex-shrink-0">
              <Instagram size={18} />
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase font-medium mb-1">Instagram</p>
              <p className="text-sm text-gray-400">@ridrip — new drops, styling inspo</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};
