export default function Home() {
  const faqs = [
    {
      q: "How does it detect cost leaks?",
      a: "We connect to your Shopify Admin API via OAuth and scan all installed apps, cross-referencing their feature sets to surface overlaps and apps with zero recent usage."
    },
    {
      q: "Is my store data safe?",
      a: "We only request read-only Shopify scopes. Your data is never sold or shared. You can revoke access at any time from your Shopify admin."
    },
    {
      q: "What if I don't find savings?",
      a: "If the tool doesn't surface at least $19/mo in potential savings within 14 days, we'll refund your subscription — no questions asked."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Shopify stores doing $10K+/mo
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Find hidden Shopify app costs{" "}
          <span className="text-[#58a6ff]">draining your profit</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Most stores overpay by $200–$600/mo on redundant or unused apps.
          Connect your store in 60 seconds and get a full cost-leak report.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start saving — $19/mo
        </a>
        <p className="mt-4 text-xs text-[#6e7681]">14-day money-back guarantee. Cancel anytime.</p>

        {/* Social proof bar */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">$340</p>
            <p className="text-xs text-[#8b949e] mt-1">avg monthly savings found</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">2 min</p>
            <p className="text-xs text-[#8b949e] mt-1">to get your full report</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">Read-only</p>
            <p className="text-xs text-[#8b949e] mt-1">Shopify API access only</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="border border-[#30363d] rounded-2xl bg-[#161b22] p-8 text-center">
          <p className="text-xs text-[#58a6ff] uppercase tracking-widest mb-2">Single plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-sm text-[#8b949e] mb-6">/month · cancel anytime</p>
          <ul className="text-sm text-[#c9d1d9] space-y-3 mb-8 text-left">
            {[
              "Full app overlap analysis",
              "Unused app detection",
              "Monthly cost-leak report",
              "Shopify OAuth — no passwords",
              "14-day money-back guarantee"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently asked questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl bg-[#161b22] p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} Shopify App Cost Leak Detector. Not affiliated with Shopify Inc.
      </footer>
    </main>
  );
}
