"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SpringButton from "@/components/SpringButton";

interface Subscriber {
  email: string;
  subscribedAt: string;
}

const TEMPLATES = [
  {
    id: "general",
    name: "General Update",
    subject: "Latest updates from Suryashakti Energies 🌞",
    content: `<h2>Powering a Greener Tomorrow</h2>
<p>Dear Valued Partner,</p>
<p>We are excited to share our latest solar achievements and project milestones with you! Thanks to your trust, we have successfully offset over 100+ tons of carbon emissions this quarter.</p>
<p>Here's what's new at Suryashakti Energies:</p>
<ul>
  <li><strong>New Industrial Installations:</strong> Read about our latest rooftop solar installation in Pune.</li>
  <li><strong>Upgraded Calculator:</strong> Estimate your solar savings with our revised 2026 tariff calculator.</li>
</ul>
<p>Ready to scale your savings? Reach out to us for a personalized review.</p>
<p>Best regards,<br/><strong>Team Suryashakti Energies</strong></p>`,
  },
  {
    id: "promo",
    name: "Special Offer",
    subject: "Monsoon Solar Discount — Save 15% on Installations! ⚡",
    content: `<h2>Exclusive Solar Offer Just for You</h2>
<p>Hello Solar Enthusiast,</p>
<p>There has never been a better time to switch to clean solar energy! For a limited time, we are offering an exclusive <strong>15% discount</strong> on all solar rooftop PV panel installations.</p>
<p><strong>Why switch now?</strong></p>
<ul>
  <li>Reduce your monthly electricity bills by up to 90%</li>
  <li>Get government subsidy benefits on residential installations</li>
  <li>Enjoy premium component warranties of up to 25 years</li>
</ul>
<p>Claim this offer today by replying to this email or calling us at +91-8446079989.</p>
<p>Stay bright,<br/><strong>Suryashakti Energies Team</strong></p>`,
  },
  {
    id: "calculator",
    name: "Solar Savings Calculator",
    subject: "How much can you save with Solar? Check in 30 seconds! 💰",
    content: `<h2>Calculate Your Solar Savings Instantly</h2>
<p>Hi there,</p>
<p>Ever wondered how much you could save by switching your home or commercial space to solar energy? Our interactive Solar Savings Calculator is now live on our website!</p>
<p>Simply enter your average monthly electricity bill and find out:</p>
<ul>
  <li>Recommended system size (in kW)</li>
  <li>Estimated payback period in years</li>
  <li>Total projected savings over 25 years</li>
</ul>
<p><a href="https://www.suryashaktienergies.com/#calculator" style="color: #0b1b44; font-weight: bold;">Click here to try the calculator now!</a></p>
<p>Best regards,<br/><strong>Suryashakti Energies</strong></p>`,
  },
];

export default function AdminNewsletter() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [loading, setLoading] = useState(false);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [error, setError] = useState("");

  // Campaign Form State
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [sendStatus, setSendStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [sendResult, setSendResult] = useState<{
    message: string;
    sentCount?: number;
    failedCount?: number;
    errors?: string[];
  } | null>(null);

  // Authenticate and Fetch Subscribers
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to authenticate.");
      }

      setSubscribers(data.subscribers || []);
      setIsAuthorized(true);
      // Initialize with first template
      handleApplyTemplate("general");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid password.");
    } finally {
      setLoading(false);
    }
  };

  const handleApplyTemplate = (templateId: string) => {
    const tmpl = TEMPLATES.find((t) => t.id === templateId);
    if (tmpl) {
      setSubject(tmpl.subject);
      setContent(tmpl.content);
    }
  };

  const handleSendCampaign = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !content.trim()) {
      alert("Subject and content cannot be empty.");
      return;
    }

    if (!confirm(`Are you sure you want to send this newsletter to all ${subscribers.length} subscriber(s)?`)) {
      return;
    }

    setSendStatus("sending");
    setSendResult(null);

    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, content, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch newsletter.");
      }

      setSendStatus(data.failedCount > 0 ? "error" : "success");
      setSendResult(data);
      if (data.failedCount === 0) {
        // Clear editor upon full success
        setSubject("");
        setContent("");
      }
    } catch (err) {
      setSendStatus("error");
      setSendResult({
        message: err instanceof Error ? err.message : "An unexpected error occurred while sending.",
      });
    }
  };

  const formatDate = (isoString: string) => {
    try {
      return new Date(isoString).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  return (
    <main className="min-h-screen bg-linear-to-br from-[#0d0d3e] via-[#080825] to-[#040412] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-abhaya text-[36px] tracking-wide text-brand-green lg:text-[44px]">
            Suryashakti Energies
          </h1>
          <p className="font-afacad text-[16px] tracking-[1.5px] text-white/60 uppercase">
            Admin Newsletter dispatch Center
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isAuthorized ? (
            /* Login Form */
            <motion.div
              key="login"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mx-auto max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md"
            >
              <h2 className="mb-6 text-center font-abhaya text-[26px]">
                Authorized Admin Login
              </h2>
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <label htmlFor="pass" className="mb-2 block font-afacad text-[14px] text-white/70">
                    Enter Admin Password
                  </label>
                  <div className="relative">
                    <input
                      id="pass"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-lg border border-white/15 bg-white/10 pl-4 pr-12 py-3 font-afacad text-[16px] text-white placeholder:text-white/20 outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/50 hover:text-white/80 transition focus:outline-none cursor-pointer"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.815 7.815L21 21m-3.956-3.956L14.53 14.53m-1.061-1.061a3 3 0 11-4.243-4.243m2.122 2.122l-2.122 2.122" />
                        </svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.644C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <p className="rounded-lg bg-red-500/10 p-3 text-center font-afacad text-[14px] text-red-400 border border-red-500/20">
                    {error}
                  </p>
                )}

                <SpringButton
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg bg-brand-green py-3 text-center font-afacad text-[16px] font-bold text-white hover:bg-brand-green/85 disabled:opacity-50"
                >
                  {loading ? "Authenticating..." : "Unlock Dashboard"}
                </SpringButton>
              </form>
            </motion.div>
          ) : (
            /* Dashboard Grid */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-3"
            >
              {/* Left Column: Stats & Subscribers List */}
              <div className="space-y-6 lg:col-span-1">
                {/* Stats Card */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
                  <h3 className="font-abhaya text-[20px] text-brand-green mb-4">
                    Campaign Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                      <p className="font-afacad text-[12px] text-white/50">Subscribers</p>
                      <p className="font-abhaya text-[28px] font-bold text-white mt-1">
                        {subscribers.length}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/5 p-4 border border-white/5">
                      <p className="font-afacad text-[12px] text-white/50">Status</p>
                      <p className="font-abhaya text-[18px] font-bold text-brand-green mt-2.5">
                        Active SMTP
                      </p>
                    </div>
                  </div>
                </div>

                {/* Subscribers List */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md h-[400px] flex flex-col">
                  <h3 className="font-abhaya text-[20px] text-brand-green mb-4 shrink-0">
                    Subscribers ({subscribers.length})
                  </h3>
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                    {subscribers.length === 0 ? (
                      <p className="text-center text-white/40 font-afacad text-[14px] mt-8">
                        No subscribers registered yet.
                      </p>
                    ) : (
                      subscribers.map((sub, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col rounded-lg bg-white/5 p-3 border border-white/5 text-sm"
                        >
                          <span className="font-afacad font-medium text-white truncate">
                            {sub.email}
                          </span>
                          <span className="font-afacad text-[10px] text-white/40 mt-1">
                            Joined: {formatDate(sub.subscribedAt)}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Composer Form */}
              <div className="lg:col-span-2">
                <form
                  onSubmit={handleSendCampaign}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md space-y-6"
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <h2 className="font-abhaya text-[24px] text-brand-green">
                      Newsletter Composer
                    </h2>
                    
                    {/* Template Picker */}
                    <div className="flex items-center gap-2">
                      <span className="font-afacad text-[12px] text-white/50">Load:</span>
                      <div className="flex gap-1">
                        {TEMPLATES.map((tmpl) => (
                          <button
                            key={tmpl.id}
                            type="button"
                            onClick={() => handleApplyTemplate(tmpl.id)}
                            className="rounded bg-white/10 px-2.5 py-1 text-[11px] font-afacad text-white/80 hover:bg-brand-green hover:text-white transition"
                          >
                            {tmpl.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label htmlFor="subject" className="mb-2 block font-afacad text-[14px] text-white/70">
                      Email Subject
                    </label>
                    <input
                      id="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Solar rooftop discounts & summer savings!"
                      className="w-full rounded-lg border border-white/15 bg-white/10 px-4 py-3 font-afacad text-[15px] text-white outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30"
                      required
                    />
                  </div>

                  {/* HTML Content TextArea */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="content" className="font-afacad text-[14px] text-white/70">
                        HTML Content
                      </label>
                      <span className="text-[11px] font-afacad text-white/40">
                        HTML formatting is supported (e.g. &lt;p&gt;, &lt;h2&gt;, &lt;strong&gt;, &lt;ul&gt;)
                      </span>
                    </div>
                    <textarea
                      id="content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Write your email body here in HTML..."
                      rows={12}
                      className="w-full rounded-lg border border-white/15 bg-white/10 p-4 font-mono text-[14px] leading-relaxed text-white outline-none focus:border-brand-green/45 focus:ring-1 focus:ring-brand-green/30 resize-none"
                      required
                    />
                  </div>

                  {/* Delivery Status Alert */}
                  {sendStatus !== "idle" && (
                    <div className={`rounded-xl border p-4 font-afacad text-[14px] ${
                      sendStatus === "sending"
                        ? "bg-blue-500/10 border-blue-500/25 text-blue-400"
                        : sendStatus === "success"
                        ? "bg-green-500/10 border-green-500/25 text-green-400"
                        : "bg-red-500/10 border-red-500/25 text-red-400"
                    }`}>
                      <p className="font-bold">
                        {sendStatus === "sending" && "📤 Dispatched Campaign..."}
                        {sendStatus === "success" && "✅ Newsletter Dispatched Successfully!"}
                        {sendStatus === "error" && "⚠️ Dispatch Finished with Warnings/Errors"}
                      </p>
                      {sendResult && (
                        <div className="mt-2 space-y-1 text-[13px]">
                          <p>{sendResult.message}</p>
                          {sendResult.sentCount !== undefined && (
                            <p>
                              Sent count: <span className="font-bold">{sendResult.sentCount}</span>
                              {sendResult.failedCount !== undefined && (
                                <> | Failed count: <span className="font-bold text-red-400">{sendResult.failedCount}</span></>
                              )}
                            </p>
                          )}
                          {sendResult.errors && sendResult.errors.length > 0 && (
                            <div className="mt-2 rounded bg-black/35 p-2 font-mono text-[11px] text-red-300 max-h-24 overflow-y-auto">
                              {sendResult.errors.map((err, idx) => (
                                <p key={idx}>{err}</p>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Send Button */}
                  <div className="flex justify-end">
                    <SpringButton
                      type="submit"
                      disabled={sendStatus === "sending" || subscribers.length === 0}
                      className="rounded-lg bg-linear-to-r from-[#0baa0e] to-brand-green px-8 py-3 font-afacad text-[16px] font-bold text-white hover:bg-brand-green/85 disabled:opacity-40"
                    >
                      {sendStatus === "sending" ? "Sending Campaign..." : "Send to All Subscribers"}
                    </SpringButton>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
