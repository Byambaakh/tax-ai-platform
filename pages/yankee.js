import Head from 'next/head';
import Link from 'next/link';

export default function Yankee() {
  return (
    <>
      <Head>
        <title>Yankee — Scale Beyond Borders</title>
        <meta name="description" content="Streamline your D2C supply chain with Yankee's global fulfillment and premium packaging solutions." />
      </Head>

      <div className="font-inter bg-white text-gray-900">

        {/* NAVBAR */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <span className="text-2xl font-extrabold text-blue-600 tracking-tight">Yankee</span>
            <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-gray-600">
              <a href="#features" className="hover:text-blue-600 transition">Features</a>
              <a href="#stats" className="hover:text-blue-600 transition">Why Yankee</a>
              <a href="#how-it-works" className="hover:text-blue-600 transition">How It Works</a>
              <a href="#testimonials" className="hover:text-blue-600 transition">Testimonials</a>
              <a href="#pricing" className="hover:text-blue-600 transition">Pricing</a>
            </div>
            <div className="flex items-center space-x-3">
              <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition">Log in</a>
              <a
                href="#contact"
                className="bg-blue-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-md"
              >
                Get Started
              </a>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section className="pt-32 pb-24 bg-gradient-to-br from-blue-50 via-white to-indigo-50">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <div className="inline-flex items-center bg-blue-100 text-blue-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              Global Fulfillment & Logistics
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 leading-tight mb-6">
              Scale Beyond<br />
              <span className="text-blue-600">Borders</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto mb-4 leading-relaxed">
              Fulfillment that works for you and your customers.
            </p>
            <p className="text-base text-gray-400 max-w-2xl mx-auto mb-10">
              Streamline your D2C supply chain with global fulfillment &amp; premium packaging —
              shipped from China to the world in 3–10 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-blue-700 transition shadow-lg text-lg"
              >
                Start Shipping Today
              </a>
              <a
                href="#features"
                className="bg-white border border-gray-200 text-gray-700 font-semibold px-8 py-4 rounded-2xl hover:border-blue-300 hover:text-blue-600 transition shadow-sm text-lg"
              >
                See How It Works
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-400">
              Rated 4.1/5 on Trustpilot &nbsp;·&nbsp; 65+ countries &nbsp;·&nbsp; No hidden fees
            </p>
          </div>
        </section>

        {/* STATS */}
        <section id="stats" className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-center text-3xl font-bold mb-14 text-white/90">
              Built for brands that want to move fast
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: '3–10 days', label: 'Worldwide delivery', sub: 'Avg. 5.5 days to the US' },
                { value: '65+', label: 'Countries served', sub: 'Centralized global logistics' },
                { value: '900+', label: 'Global routes', sub: 'Smart carrier routing engine' },
                { value: '50%', label: 'Cost savings', sub: 'vs. traditional fulfillment' },
              ].map((stat) => (
                <div key={stat.value} className="bg-blue-700/50 rounded-2xl p-6">
                  <div className="text-4xl font-extrabold mb-1">{stat.value}</div>
                  <div className="text-sm font-semibold text-blue-100 uppercase tracking-wide mb-1">{stat.label}</div>
                  <div className="text-xs text-blue-200">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">
                Everything your brand needs to ship globally
              </h2>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                We removed every downside of traditional fulfillment and turned real operator
                experience into one powerful platform.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '⚡',
                  title: 'Same or Next Day Shipping',
                  desc: 'Multiple warehouse shifts ensure your orders ship the same or next day. Start selling one day post-production.',
                },
                {
                  icon: '🌍',
                  title: 'Smart Global Routing',
                  desc: 'Our custom routing engine picks the fastest and most reliable carrier line for every single order, across 900+ routes.',
                },
                {
                  icon: '📦',
                  title: 'Premium Packaging',
                  desc: 'Factory-direct custom packaging through our co-owned Paking Duck facility. Cut supplier markups and improve quality.',
                },
                {
                  icon: '📊',
                  title: 'Full WMS Dashboard',
                  desc: 'Real-time order flow, live inventory, smart restock alerts, and a custom tracking engine — all in one place.',
                },
                {
                  icon: '🔒',
                  title: 'Local Delivery Experience',
                  desc: 'Customers see only last-mile tracking from local couriers. A clean, trusted delivery experience every time.',
                },
                {
                  icon: '💬',
                  title: '24/7 Real Support',
                  desc: 'Strong English-speaking support, real account managers, and full transparency. We\'re operators — not just a platform.',
                },
              ].map((f) => (
                <div
                  key={f.title}
                  className="bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:shadow-lg hover:border-blue-200 transition"
                >
                  <div className="text-3xl mb-4">{f.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4">How Yankee Works</h2>
              <p className="text-lg text-gray-500 max-w-xl mx-auto">
                From production to your customer's door — faster, cheaper, and simpler than ever.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { step: '01', title: 'Connect Your Store', desc: 'Integrate Shopify or your platform seamlessly. Our team handles the technical setup.' },
                { step: '02', title: 'Send Us Your Stock', desc: 'Ship inventory to our fulfillment center located next to your manufacturing facilities.' },
                { step: '03', title: 'We Pick & Pack', desc: 'Orders are processed same or next day across multiple warehouse shifts with real-time tracking.' },
                { step: '04', title: 'Delivered in Days', desc: 'Products reach your customers in 3–10 days worldwide with a clean local delivery experience.' },
              ].map((item) => (
                <div key={item.step} className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
                  <div className="text-5xl font-extrabold text-blue-100 mb-3">{item.step}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CASHFLOW PROBLEM */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <div className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  The Old Way
                </div>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                  Traditional fulfillment is killing your cash flow
                </h2>
                <ul className="space-y-4">
                  {[
                    'Cash tied up in inventory for months',
                    'Products at sea for 2+ months before they sell',
                    'Buying based on predictions — risking overstock or understock',
                    'Product to market in 2–3 months minimum',
                    'Multiple warehouses draining margins globally',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-600">
                      <span className="text-red-400 mt-0.5">✕</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="inline-block bg-green-50 text-green-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-4">
                  The Yankee Way
                </div>
                <h2 className="text-4xl font-extrabold text-gray-900 mb-6">
                  One centralized hub. Full control.
                </h2>
                <ul className="space-y-4">
                  {[
                    'Ship globally within 1 day post-production',
                    'One centralized hub next to your factories',
                    'Real-time inventory — no more guesswork',
                    'Up to 50% cost savings vs. traditional models',
                    'Turn cash flow into profit with smarter fulfillment',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-600">
                      <span className="text-green-500 mt-0.5">✓</span>
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 bg-blue-50 rounded-2xl p-6">
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold mb-2">Example Savings</p>
                  <div className="flex items-end gap-4">
                    <div>
                      <p className="text-3xl font-extrabold text-blue-600">$7.06</p>
                      <p className="text-xs text-gray-500 mt-1">With Yankee</p>
                    </div>
                    <div className="text-gray-300 text-2xl font-light">vs</div>
                    <div>
                      <p className="text-3xl font-extrabold text-gray-400 line-through">$11.86</p>
                      <p className="text-xs text-gray-400 mt-1">Traditional</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-3">200g fashion product shipped to the US</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="py-24 bg-blue-50">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-14">
              <h2 className="text-4xl font-extrabold text-gray-900 mb-3">Trusted by operators worldwide</h2>
              <div className="flex items-center justify-center gap-1 text-yellow-400 text-lg">
                {'★★★★'.split('').map((s, i) => <span key={i}>{s}</span>)}
                <span className="text-yellow-300">★</span>
                <span className="text-gray-500 text-sm ml-2">4.1/5 on Trustpilot</span>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  quote: 'Yankee is more than just a 3PL — they\'re a true growth partner. Seamless, reliable, and always there.',
                  author: 'Sarah K.',
                  role: 'Founder, DTC Fashion Brand',
                },
                {
                  quote: 'We scaled from a few orders to over a thousand a day seamlessly. Excellent backend support and unbeatable service.',
                  author: 'James T.',
                  role: 'Head of Operations, E-commerce Brand',
                },
                {
                  quote: 'Instrumental in streamlining our operations — allowing us to focus on growth while they handle the heavy lifting.',
                  author: 'Maria L.',
                  role: 'Co-founder, Consumer Goods',
                },
              ].map((t) => (
                <div key={t.author} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                  <div className="text-yellow-400 text-sm mb-4">★★★★★</div>
                  <p className="text-gray-700 text-sm leading-relaxed italic mb-6">"{t.quote}"</p>
                  <div>
                    <p className="font-bold text-gray-900 text-sm">{t.author}</p>
                    <p className="text-gray-400 text-xs">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRICING */}
        <section id="pricing" className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-lg text-gray-500 max-w-xl mx-auto mb-14">
              No hidden fees. No surprises. Just straightforward pricing that scales with your business.
            </p>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  plan: 'Starter',
                  desc: 'Perfect for brands getting started with global fulfillment.',
                  price: 'Custom',
                  features: ['Up to 500 orders/month', 'Standard routing', 'Shopify integration', 'Email support'],
                  highlight: false,
                },
                {
                  plan: 'Growth',
                  desc: 'For scaling brands that need speed, flexibility, and support.',
                  price: 'Custom',
                  features: ['Unlimited orders', 'Smart routing engine', 'Custom packaging', 'Real account manager', '24/7 priority support'],
                  highlight: true,
                },
                {
                  plan: 'Enterprise',
                  desc: 'Full-stack solution for high-volume operators.',
                  price: 'Custom',
                  features: ['Dedicated warehouse space', 'Hybrid fulfillment model', 'Advanced WMS access', 'Custom integrations', 'Dedicated team'],
                  highlight: false,
                },
              ].map((p) => (
                <div
                  key={p.plan}
                  className={`rounded-2xl p-8 border text-left ${
                    p.highlight
                      ? 'bg-blue-600 border-blue-600 text-white shadow-xl scale-105'
                      : 'bg-white border-gray-200 text-gray-900 shadow-sm'
                  }`}
                >
                  <h3 className={`text-xl font-extrabold mb-1 ${p.highlight ? 'text-white' : 'text-gray-900'}`}>{p.plan}</h3>
                  <p className={`text-sm mb-6 ${p.highlight ? 'text-blue-100' : 'text-gray-500'}`}>{p.desc}</p>
                  <p className={`text-3xl font-extrabold mb-6 ${p.highlight ? 'text-white' : 'text-blue-600'}`}>{p.price}</p>
                  <ul className="space-y-2 mb-8">
                    {p.features.map((f) => (
                      <li key={f} className={`text-sm flex items-center gap-2 ${p.highlight ? 'text-blue-100' : 'text-gray-600'}`}>
                        <span className={p.highlight ? 'text-blue-200' : 'text-green-500'}>✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`block text-center text-sm font-semibold py-3 rounded-xl transition ${
                      p.highlight
                        ? 'bg-white text-blue-600 hover:bg-blue-50'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    Get a Quote
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-24 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Ready to scale beyond borders?
            </h2>
            <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
              Join hundreds of brands shipping globally with Yankee. Clear communication,
              full transparency, and a tech stack that gives you complete control.
            </p>
            <form className="max-w-md mx-auto flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-5 py-3.5 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
              />
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-5 py-3.5 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
              />
              <input
                type="text"
                placeholder="Monthly order volume (approx.)"
                className="w-full px-5 py-3.5 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
              />
              <button
                type="submit"
                className="bg-white text-blue-600 font-bold py-4 rounded-xl hover:bg-blue-50 transition text-base shadow-lg"
              >
                Get Started — It's Free
              </button>
            </form>
            <p className="text-blue-200 text-xs mt-5">No commitment required. We'll reach out within 24 hours.</p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-400 py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-10 mb-10">
              <div>
                <h3 className="text-white font-extrabold text-xl mb-3">Yankee</h3>
                <p className="text-sm leading-relaxed">
                  Global fulfillment built by operators, for operators. Scale your brand beyond borders.
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">Global Fulfillment</a></li>
                  <li><a href="#" className="hover:text-white transition">Last Mile Delivery</a></li>
                  <li><a href="#" className="hover:text-white transition">Hybrid Fulfillment</a></li>
                  <li><a href="#" className="hover:text-white transition">Premium Packaging</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#" className="hover:text-white transition">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                  <li><a href="#" className="hover:text-white transition">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition">Help Center</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
                <ul className="space-y-2 text-sm">
                  <li>support@yankeeship.com</li>
                  <li>24/7 Live Chat</li>
                  <li>Real Account Managers</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between text-xs">
              <p>© 2026 Yankee. All rights reserved.</p>
              <div className="flex gap-4 mt-3 md:mt-0">
                <a href="#" className="hover:text-white transition">Privacy Policy</a>
                <a href="#" className="hover:text-white transition">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}
