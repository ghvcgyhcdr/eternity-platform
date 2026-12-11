import { useEffect, useState } from "react";
import patronImg from "../assets/patron.jpg";
import { ArrowRight, Editable, Reveal, SectionHead, useContent } from "./ui";
import { sendTelegramNotification } from "../supabase";

const AMOUNTS = ["5", "15", "50", "100"];

function Tick({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path d="m2.5 8.5 3.5 3.5 7.5-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export default function Tiers() {
  const { c } = useContent();
  const [sel, setSel] = useState("15");
  const [custom, setCustom] = useState("");
  const [open, setOpen] = useState(false);
  const [cryptoOpen, setCryptoOpen] = useState(false);
  const [cryptoEmail, setCryptoEmail] = useState("");
  const [cryptoName, setCryptoName] = useState("");
  const [cryptoError, setCryptoError] = useState("");
  const [briefingOpen, setBriefingOpen] = useState(false);
  const [briefingName, setBriefingName] = useState("");
  const [briefingEmail, setBriefingEmail] = useState("");
  const [briefingTelegram, setBriefingTelegram] = useState("");
  const [briefingAmount, setBriefingAmount] = useState(String(c.links.briefingMinAmount || 1000));
  const [briefingComment, setBriefingComment] = useState("");
  const [briefingError, setBriefingError] = useState("");
  const [briefingSending, setBriefingSending] = useState(false);
  const [briefingSent, setBriefingSent] = useState(false);
  const [error, setError] = useState("");
  const [testComplete, setTestComplete] = useState(false);
  const [testReference, setTestReference] = useState("");

  const value = sel === "custom" ? custom : sel;
  const numeric = Number(value);
  const paymentTemplate = c.links.payment.trim();
  const gatewayReady = paymentTemplate !== "" && paymentTemplate !== "#";
  // A gateway can receive the chosen amount when its configured URL includes {amount}.
  const paymentHref = gatewayReady
    ? paymentTemplate.replaceAll("{amount}", encodeURIComponent(String(numeric))).replaceAll("{currency}", "USD")
    : "";

  useEffect(() => {
    document.body.style.overflow = open || cryptoOpen || briefingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, cryptoOpen, briefingOpen]);

  useEffect(() => {
    if (!open && !cryptoOpen && !briefingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); setCryptoOpen(false); setBriefingOpen(false); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, cryptoOpen, briefingOpen]);

  const wallets = [
    { label: "USDT · TRC20", address: c.links.wallets.usdtTrc20 },
    { label: "USDT · ERC20", address: c.links.wallets.usdtErc20 },
    { label: "BTC", address: c.links.wallets.btc },
    { label: "ETH", address: c.links.wallets.eth },
  ];

  const confirmCryptoTransfer = async () => {
    if (!cryptoName.trim()) {
      setCryptoError("Please enter the name for the registry.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cryptoEmail.trim())) {
      setCryptoError("Please enter a valid email address.");
      return;
    }
    try {
      await sendTelegramNotification({ name: cryptoName.trim(), email: cryptoEmail.trim() });
      setCryptoError("Notification sent. Payment is not verified automatically.");
    } catch (e) {
      setCryptoError(e instanceof Error ? e.message : "Could not send notification.");
    }
  };

  const submitBriefing = async () => {
    const minimum = Number(c.links.briefingMinAmount) || 1000;
    const amount = Number(briefingAmount);
    if (!briefingName.trim()) { setBriefingError("Please enter your name."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(briefingEmail.trim())) { setBriefingError("Please enter a valid email address."); return; }
    if (!Number.isFinite(amount) || amount < minimum) { setBriefingError(`Minimum planned contribution is $${minimum.toLocaleString("en-US")}.`); return; }
    setBriefingSending(true);
    setBriefingError("");
    try {
      await sendTelegramNotification({
        type: "briefing",
        name: briefingName.trim(),
        email: briefingEmail.trim(),
        telegram: briefingTelegram.trim(),
        amount,
        comment: briefingComment.trim()
      });
      setBriefingSent(true);
    } catch (e) {
      setBriefingError(e instanceof Error ? e.message : "Could not send request.");
    } finally {
      setBriefingSending(false);
    }
  };

  const confirm = () => {
    if (!value || Number.isNaN(numeric) || numeric < 1) {
      setError("Enter an amount of $1 or more.");
      return;
    }
    setError("");
    setTestComplete(false);
    setTestReference("");
    setOpen(true);
  };

  return (
    <section id="access" data-rail="03" data-label="Access" className="border-b border-line">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-32 lg:px-14">
        <SectionHead code={c.tiers.code} title="tiers.title" note={c.tiers.note} />

        <Reveal className="mt-8 max-w-[62ch] text-[1.0625rem] leading-relaxed text-mute lg:ml-[25%]">
          <Editable path="tiers.intro" as="span" multiline ph="Access introduction" />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-6">
          {/* ---------- Tier 01 · Early Access ---------- */}
          <Reveal className="plate relative flex flex-col p-7 md:p-9 lg:col-span-7">
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="label text-teal">Tier 01</span>
                <h3 className="mt-4 font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-tight font-medium tracking-[-0.02em] text-fog">
                  <Editable path="tiers.early.name" ph="Tier name" />
                </h3>
              </div>
              <span className="label-sm shrink-0 text-mute/40 tnum">ACC-01</span>
            </div>

            <p className="mt-5 max-w-[52ch] text-[0.9375rem] leading-relaxed text-mute md:text-[1rem]">
              <Editable path="tiers.early.desc" as="span" multiline ph="Tier description" />
            </p>

            {/* amount selector */}
            <div className="mt-8">
              <span className="label text-mute/60">Select amount · USD</span>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {AMOUNTS.map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => {
                      setSel(a);
                      setError("");
                    }}
                    aria-pressed={sel === a}
                    className={`border py-3.5 font-mono text-[0.9375rem] tnum transition-colors duration-200 ${
                      sel === a
                        ? "border-teal bg-teal/10 text-fog"
                        : "border-line text-mute hover:border-fog/30 hover:text-fog"
                    }`}
                  >
                    ${a}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setSel("custom");
                    setError("");
                  }}
                  aria-pressed={sel === "custom"}
                  className={`border py-3.5 font-mono text-[0.8125rem] tracking-[0.06em] transition-colors duration-200 ${
                    sel === "custom"
                      ? "border-teal bg-teal/10 text-fog"
                      : "border-line text-mute hover:border-fog/30 hover:text-fog"
                  }`}
                >
                  Custom
                </button>
              </div>

              {sel === "custom" && (
                <div className="mt-3 flex items-center gap-3 fade-up" style={{ animationDuration: "0.3s" }}>
                  <span className="flex h-12 flex-1 items-center border border-teal/60 bg-teal/5 px-4">
                    <span className="mr-1 font-mono text-mute">$</span>
                    <input
                      autoFocus
                      type="number"
                      min="1"
                      step="any"
                      inputMode="decimal"
                      value={custom}
                      onChange={(e) => {
                        setCustom(e.target.value.replace(/[^\d.]/g, ""));
                        setError("");
                      }}
                      placeholder="1.00"
                      aria-label="Custom amount in US dollars"
                      className="h-full w-full bg-transparent font-mono text-[0.9375rem] text-fog tnum outline-none placeholder:text-mute/40"
                    />
                    <span className="label-sm ml-2 text-mute/50">min $1</span>
                  </span>
                </div>
              )}

              <p className="label mt-3 h-4 text-[#e2a0a0]" role="status">
                {error}
              </p>
            </div>

            {/* included */}
            <ul className="mt-5 grid gap-3 border-t border-line pt-6">
              {c.tiers.early.bullets.map((_, i) => (
                <li key={i} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-mute">
                  <Tick className="mt-1 h-3.5 w-3.5 shrink-0 text-teal" />
                  <Editable path={`tiers.early.bullets.${i}`} as="span" multiline ph="Benefit" />
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={confirm}
                className="group inline-flex items-center gap-3 bg-teal px-7 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 hover:bg-fog"
              >
                <Editable path="tiers.early.cta" ph="CTA label" />
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => { setCryptoError(""); setCryptoOpen(true); }}
                className="inline-flex items-center gap-3 border border-teal/60 px-6 py-4 font-mono text-[0.7rem] font-medium tracking-[0.1em] text-teal uppercase transition-colors duration-300 hover:bg-teal/10"
              >
                Contribute with Crypto <span className="text-mute/70">(USDT / BTC / ETH)</span>
              </button>
              <span className="label-sm max-w-[26ch] text-mute/50">
                <Editable path="tiers.early.hint" ph="Checkout hint" />
              </span>
            </div>
          </Reveal>

          {/* ---------- Tier 02 · Patron ---------- */}
          <Reveal className="relative flex flex-col overflow-hidden border border-teal/30 p-7 md:p-9 lg:col-span-5" delay={120}>
            <img
              src={patronImg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-[50%_65%] opacity-45"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,18,20,0.78)_0%,rgba(16,18,20,0.86)_55%,rgba(16,18,20,0.96)_100%)]" />

            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between gap-6">
                <span className="label text-teal">Tier 02 · By invitation</span>
                <span className="label-sm shrink-0 text-mute/40 tnum">ACC-02</span>
              </div>

              <h3 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-[1.12] font-medium tracking-[-0.02em] text-fog">
                <Editable path="tiers.vip.name" ph="VIP tier name" />
              </h3>

              <p className="mt-5 font-mono text-[1.75rem] leading-none text-teal tnum">${(c.links.briefingMinAmount || 1000).toLocaleString("en-US")}+</p>
              <p className="label mt-3 text-mute/60">
                <Editable path="tiers.vip.note" ph="Minimum note" />
              </p>

              <p className="mt-6 max-w-[44ch] text-[0.9375rem] leading-relaxed text-mute md:text-[1rem]">
                <Editable path="tiers.vip.desc" as="span" multiline ph="VIP description" />
              </p>

                      <button
                  type="button"
                  onClick={() => { setBriefingError(""); setBriefingSent(false); setBriefingOpen(true); }}
                  className="group inline-flex items-center justify-between gap-3 border border-teal/70 px-6 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-teal uppercase transition-colors duration-300 hover:bg-teal hover:text-ink"
                >
                  Request Private Briefing
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
                {c.links.email && (
                  <a
                    href={`mailto:${c.links.email}?subject=Founding%20Patron%20Briefing`}
                    className="label text-mute transition-colors duration-300 hover:text-fog"
                  >
                    or write to <span className="text-fog/80">{c.links.email}</span>
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ---------- Private Research Briefing modal ---------- */}
      {briefingOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Private Research Briefing">
          <button type="button" className="absolute inset-0 bg-ink/85 backdrop-blur-[2px]" aria-label="Close briefing dialog" onClick={() => setBriefingOpen(false)} />
          <div className="fade-up plate-solid relative max-h-[90vh] w-full max-w-xl overflow-y-auto p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] md:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <span className="label text-teal">Private · By request</span>
                <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-fog">Private Research Briefing</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">Submit your details to request a private briefing.</p>
              </div>
              <button type="button" onClick={() => setBriefingOpen(false)} aria-label="Close" className="label-sm text-mute hover:text-fog">✕</button>
            </div>

            {briefingSent ? (
              <div className="mt-7 border-t border-line pt-6">
                <p className="label text-teal">Request submitted</p>
                <p className="mt-3 text-sm leading-relaxed text-fog">Thank you. Your Private Research Briefing request has been sent.</p>
                <button type="button" onClick={() => setBriefingOpen(false)} className="mt-7 w-full bg-teal px-6 py-4 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase hover:bg-fog">Close</button>
              </div>
            ) : (
              <form className="mt-7 grid gap-4 border-t border-line pt-6" onSubmit={(e) => { e.preventDefault(); void submitBriefing(); }}>
                <label className="block">
                  <span className="label-sm text-mute">Name *</span>
                  <input required type="text" value={briefingName} onChange={(e) => { setBriefingName(e.target.value); setBriefingError(""); }} placeholder="Your full name" className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none placeholder:text-mute/40 focus:border-teal" />
                </label>
                <label className="block">
                  <span className="label-sm text-mute">Email *</span>
                  <input required type="email" value={briefingEmail} onChange={(e) => { setBriefingEmail(e.target.value); setBriefingError(""); }} placeholder="you@example.com" className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none placeholder:text-mute/40 focus:border-teal" />
                </label>
                <label className="block">
                  <span className="label-sm text-mute">Telegram username (optional)</span>
                  <input type="text" value={briefingTelegram} onChange={(e) => setBriefingTelegram(e.target.value)} placeholder="@username" className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none placeholder:text-mute/40 focus:border-teal" />
                </label>
                <label className="block">
                  <span className="label-sm text-mute">Planned contribution (USD) *</span>
                  <input required type="number" min={Number(c.links.briefingMinAmount) || 1000} step="1" value={briefingAmount} onChange={(e) => { setBriefingAmount(e.target.value); setBriefingError(""); }} className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none focus:border-teal" />
                  <span className="mt-2 block text-xs text-mute/60">Minimum: ${(Number(c.links.briefingMinAmount) || 1000).toLocaleString("en-US")} USD</span>
                </label>
                <label className="block">
                  <span className="label-sm text-mute">Comment (optional)</span>
                  <textarea rows={4} value={briefingComment} onChange={(e) => setBriefingComment(e.target.value)} placeholder="Anything you would like us to know..." className="mt-2 w-full resize-y border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none placeholder:text-mute/40 focus:border-teal" />
                </label>
                <p className="min-h-5 text-xs text-[#e2a0a0]" role="status">{briefingError}</p>
                <button type="submit" disabled={briefingSending} className="flex w-full items-center justify-between gap-3 bg-teal px-6 py-4 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:bg-fog disabled:cursor-wait disabled:opacity-50">
                  {briefingSending ? "Submitting..." : "Submit Briefing Request"}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <p className="text-xs leading-relaxed text-mute/50">Submitting this request does not make a payment.</p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ---------- crypto contribution modal ---------- */}
      {cryptoOpen && (
        <div className="fixed inset-0 z-[60] flex items-end justify-center p-4 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label="Contribute with cryptocurrency">
          <button type="button" className="absolute inset-0 bg-ink/85 backdrop-blur-[2px]" aria-label="Close crypto dialog" onClick={() => setCryptoOpen(false)} />
          <div className="fade-up plate-solid relative max-h-[90vh] w-full max-w-xl overflow-y-auto p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] md:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <span className="label text-teal">Early Access · Crypto contribution</span>
                <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.03em] text-fog">Contribute with Crypto</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">Send your contribution to one of the wallet addresses below. Select the correct network before sending.</p>
              </div>
              <button type="button" onClick={() => setCryptoOpen(false)} aria-label="Close" className="label-sm text-mute hover:text-fog">✕</button>
            </div>

            <div className="mt-7 grid gap-3">
              {wallets.map((wallet) => (
                <div key={wallet.label} className="border border-line bg-ink/40 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="label text-teal">{wallet.label}</span>
                    {wallet.address ? (
                      <button type="button" onClick={() => void navigator.clipboard?.writeText(wallet.address)} className="label-sm border border-line px-3 py-2 text-fog transition-colors hover:border-teal hover:text-teal">Copy address</button>
                    ) : <span className="label-sm text-mute/50">Address not configured</span>}
                  </div>
                  <p className="mt-3 break-all font-mono text-xs leading-relaxed text-mute">{wallet.address || "Add wallet address in src/content.ts"}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 border-t border-line pt-6">
              <p className="label text-mute/70">Registry details</p>
              <label className="mt-4 block">
                <span className="label-sm text-mute">Email</span>
                <input type="email" value={cryptoEmail} onChange={(e) => { setCryptoEmail(e.target.value); setCryptoError(""); }} placeholder="you@example.com" className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none transition-colors placeholder:text-mute/40 focus:border-teal" />
              </label>
              <label className="mt-4 block">
                <span className="label-sm text-mute">Name / Heir for Registry</span>
                <input type="text" value={cryptoName} onChange={(e) => { setCryptoName(e.target.value); setCryptoError(""); }} placeholder="Full name or designated heir" className="mt-2 w-full border border-line bg-ink/50 px-4 py-3 text-sm text-fog outline-none transition-colors placeholder:text-mute/40 focus:border-teal" />
              </label>
              <p className="mt-3 min-h-5 text-xs text-[#e2a0a0]" role="status">{cryptoError}</p>
              <button type="button" onClick={confirmCryptoTransfer} className="mt-3 flex w-full items-center justify-between gap-3 bg-teal px-6 py-4 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:bg-fog">
                Confirm Transfer <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-4 text-xs leading-relaxed text-mute/50">Confirmation opens an email draft to the registry owner, or Telegram’s share dialog if no email is configured. This does not verify blockchain payment automatically.</p>
            </div>
          </div>
        </div>
      )}

      {/* ---------- confirmation modal ---------- */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Confirm access level"
        >
          <div className="absolute inset-0 bg-ink/85 backdrop-blur-[2px]" onClick={() => setOpen(false)} />

          <div className="fade-up plate-solid relative max-h-[88vh] w-full max-w-lg overflow-y-auto p-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] md:p-9">
            <div className="flex items-start justify-between gap-6">
              <span className="label text-teal">{testComplete ? "Test checkout · complete" : "Test checkout · demo mode"}</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="label-sm text-mute transition-colors hover:text-fog"
              >
                Esc ✕
              </button>
            </div>

            <p className="mt-7 font-display text-[clamp(2.5rem,8vw,3.5rem)] leading-none font-medium tracking-[-0.03em] text-fog tnum">
              ${Number.isNaN(numeric) ? "0" : numeric.toLocaleString("en-US")}
            </p>
            <p className="label mt-4 text-mute">
              Early Access · one-time contribution · usd
            </p>

            {testComplete ? (
              <div className="mt-7 border-t border-line pt-6">
                <div className="flex items-center gap-3 text-teal">
                  <Tick className="h-5 w-5" />
                  <span className="label">Demo flow completed</span>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-fog">
                  This was a simulated checkout only. No payment was submitted and no money was charged.
                </p>
                <p className="label mt-4 text-mute/60">TEST REFERENCE · {testReference}</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="mt-7 w-full bg-teal px-6 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors hover:bg-fog"
                >
                  Close test checkout
                </button>
              </div>
            ) : (
              <>
                <ul className="mt-7 grid gap-2.5 border-t border-line pt-6">
                  {c.tiers.early.bullets.slice(0, 3).map((b, i) => (
                    <li key={i} className="flex items-start gap-3 text-[0.9375rem] leading-snug text-mute">
                      <Tick className="mt-1 h-3.5 w-3.5 shrink-0 text-teal" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-col gap-3">
                  {gatewayReady ? (
                    <a
                      href={paymentHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center justify-between gap-3 bg-teal px-6 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 hover:bg-fog"
                      autoFocus
                    >
                      Proceed to secure payment
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <>
                      <div className="border border-teal/30 bg-teal/5 p-4">
                        <p className="label text-teal">TEST MODE · NO REAL PAYMENT</p>
                        <p className="mt-2 text-[0.875rem] leading-relaxed text-mute">
                          Preview the checkout experience. This button only simulates a successful payment; it does not contact a bank, collect card details or charge money.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setTestReference(`DEMO-${Date.now().toString(36).toUpperCase()}`);
                          setTestComplete(true);
                        }}
                        className="group inline-flex items-center justify-between gap-3 bg-teal px-6 py-4 font-mono text-[0.75rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 hover:bg-fog"
                        autoFocus
                      >
                        Simulate test payment
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="label border border-line px-6 py-4 text-mute transition-colors duration-300 hover:border-fog/30 hover:text-fog"
                  >
                    Change amount
                  </button>
                </div>

                <p className="label-sm mt-6 text-mute/45">
                  Contributions fund research and access to non-public material only. No medical service is provided.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
