export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For DevOps Teams &amp; Engineering Managers
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
          Track Incident Response Times{' '}
          <span className="text-[#58a6ff]">Across Teams</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Monitor how long each team takes to respond to incidents, identify bottlenecks, and improve your mean time to respond with real-time dashboards and webhook integrations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={checkoutUrl}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Tracking — $39/mo
          </a>
          <a
            href="#faq"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-medium px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {[['< 2min', 'Avg Setup'], ['99.9%', 'Uptime'], ['50+', 'Integrations']].map(([val, label]) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-sm text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Simple, Transparent Pricing</h2>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-center mb-8">
            <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-4 border border-[#58a6ff]/20">PRO PLAN</span>
            <div className="text-5xl font-bold text-white mb-2">$39<span className="text-xl text-[#8b949e] font-normal">/mo</span></div>
            <p className="text-[#8b949e]">Everything you need to track and improve incident response</p>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              'Real-time incident tracking dashboard',
              'Webhook integrations (PagerDuty, OpsGenie, Datadog)',
              'Team-level response time analytics',
              'Bottleneck identification & alerts',
              'PostgreSQL-backed incident history',
              'Redis-powered live team dashboards',
              'Unlimited team members',
              'Priority email support',
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="text-[#58a6ff] mt-0.5 flex-shrink-0">✓</span>
                <span className="text-[#c9d1d9] text-sm">{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-4 rounded-lg text-lg transition-colors"
          >
            Get Started Now
          </a>
          <p className="text-center text-[#8b949e] text-xs mt-4">Cancel anytime. No long-term contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              q: 'How does the webhook integration work?',
              a: 'Connect your existing monitoring tools like PagerDuty, OpsGenie, or Datadog via webhooks. When an incident fires, we automatically start tracking response times across all assigned teams — no manual entry required.',
            },
            {
              q: 'How is response time calculated?',
              a: 'Response time is measured from the moment an incident is created to when a team member acknowledges or takes action on it. You can customize thresholds and SLA targets per team or severity level.',
            },
            {
              q: 'Can I track multiple teams separately?',
              a: 'Yes. Each team gets its own dashboard with individual response time metrics, historical trends, and bottleneck reports. Managers can view a unified cross-team overview or drill down into specific teams.',
            },
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold text-lg mb-3">{q}</h3>
              <p className="text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Incident Response Time Tracker. All rights reserved.
      </footer>
    </main>
  )
}
