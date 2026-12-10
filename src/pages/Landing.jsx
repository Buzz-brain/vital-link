import React from "react";
import { Link } from "react-router-dom";
import { Activity, HeartPulse, Bell, Video, ShieldCheck, Cpu, ArrowRight, Check, Stethoscope, UserRound, TrendingUp, Wifi } from "lucide-react";
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";

const heroVitals = [
  { t: "06:00", hr: 68, spo2: 98 },
  { t: "08:00", hr: 72, spo2: 97 },
  { t: "10:00", hr: 75, spo2: 98 },
  { t: "12:00", hr: 82, spo2: 96 },
  { t: "14:00", hr: 78, spo2: 98 },
  { t: "16:00", hr: 74, spo2: 99 },
  { t: "18:00", hr: 71, spo2: 98 },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <HowItWorks />
      <Monitoring />
      <Insights />
      <Alerts />
      <Telemedicine />
      <Experience />
      <Security />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Activity className="h-5 w-5" strokeWidth={2.5} />
          </span>
          <span className="text-lg font-bold tracking-tight">Vital<span className="text-primary">Link</span></span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#how" className="text-sm font-medium text-muted-foreground hover:text-foreground">Platform</a>
          <a href="#monitoring" className="text-sm font-medium text-muted-foreground hover:text-foreground">Monitoring</a>
          <a href="#security" className="text-sm font-medium text-muted-foreground hover:text-foreground">Security</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground">Sign in</Link>
          <Link to="/login" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Get Started</Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/60 to-background" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
            <span className="flex h-1.5 w-1.5 rounded-full bg-healthy" /> IoT-enabled telemedicine platform
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight lg:text-5xl">
            Healthcare monitoring, wherever your patients are.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted-foreground">
            Connect patients, clinicians and real-time health data in one secure telemedicine platform — built for remote patient monitoring.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              Get Started <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#how" className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold text-foreground hover:bg-muted">
              Explore Platform
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-healthy" /> HIPAA-minded</span>
            <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-healthy" /> Real-time vitals</span>
            <span className="inline-flex items-center gap-1.5"><Check className="h-4 w-4 text-healthy" /> Role-based access</span>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}

function HeroVisual() {
  return (
    <div className="relative">
      <div className="rounded-3xl border border-border bg-card p-5 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary"><HeartPulse className="h-4 w-4" /></span>
            <div>
              <p className="text-sm font-semibold">Sarah Johnson</p>
              <p className="text-xs text-muted-foreground">Remote Vital Monitor · ESP32-PT-204</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-healthy-soft px-2.5 py-1 text-xs font-medium text-healthy">
            <Wifi className="h-3 w-3" /> Connected
          </span>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          {[
            { label: "Heart Rate", val: "72", unit: "BPM", tone: "text-healthy" },
            { label: "SpO₂", val: "98", unit: "%", tone: "text-healthy" },
            { label: "Temp", val: "36.7", unit: "°C", tone: "text-healthy" },
          ].map((v) => (
            <div key={v.label} className="rounded-2xl border border-border bg-muted/30 p-3">
              <p className="text-xs text-muted-foreground">{v.label}</p>
              <p className="mt-1 flex items-baseline gap-1">
                <span className={`text-2xl font-semibold tabular-nums ${v.tone}`}>{v.val}</span>
                <span className="text-xs text-muted-foreground">{v.unit}</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-border bg-muted/30 p-3">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground">Heart rate trend · 24h</p>
            <span className="text-xs text-healthy">Normal range</span>
          </div>
          <div className="mt-2 h-24">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={heroVitals} margin={{ top: 4, right: 4, left: 4, bottom: 0 }}>
                <defs>
                  <linearGradient id="hrGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(175 60% 32%)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="hsl(175 60% 32%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="t" hide />
                <YAxis hide domain={[55, 90]} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Area type="monotone" dataKey="hr" stroke="hsl(175 60% 32%)" strokeWidth={2} fill="url(#hrGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-critical/30 bg-card p-3 shadow-lg sm:block">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-critical-soft text-critical"><Bell className="h-4 w-4" /></span>
          <div>
            <p className="text-xs font-semibold">High Heart Rate</p>
            <p className="text-[11px] text-muted-foreground">Michael Okoro · 145 BPM</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Section({ id, eyebrow, title, subtitle, children, className = "" }) {
  return (
    <section id={id} className={`mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24 ${className}`}>
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">{eyebrow}</span>
        <h2 className="mt-3 text-3xl font-bold tracking-tight lg:text-4xl">{title}</h2>
        {subtitle && <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="mt-12">{children}</div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: Cpu, title: "Connect IoT devices", desc: "Pair remote vital monitors, pulse oximeters and wearables to each patient securely." },
    { icon: Activity, title: "Stream vitals", desc: "Heart rate, SpO₂, temperature and blood pressure flow into the platform in real time." },
    { icon: Bell, title: "Detect anomalies", desc: "Smart thresholds flag abnormal readings and alert the care team instantly." },
    { icon: Video, title: "Care remotely", desc: "Review trends, add notes and run video consultations — all from one workspace." },
  ];
  return (
    <Section id="how" eyebrow="How it works" title="From device to doctor in one calm workflow" subtitle="A clear path from the patient's bedside to the clinician's screen.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} className="rounded-2xl border border-border bg-card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-semibold text-muted-foreground">Step {i + 1}</p>
              <h3 className="mt-1 text-base font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Monitoring() {
  return (
    <Section id="monitoring" eyebrow="Remote monitoring" title="Continuous visibility into every patient" subtitle="Live readings from IoT devices give clinicians an always-current picture of patient health — without overwhelming the screen.">
      <div className="grid gap-5 lg:grid-cols-3">
        {[
          { icon: HeartPulse, label: "Heart Rate", val: "72", unit: "BPM", status: "Normal" },
          { icon: Activity, label: "SpO₂", val: "98", unit: "%", status: "Normal" },
          { icon: TrendingUp, label: "Blood Pressure", val: "118/76", unit: "mmHg", status: "Normal" },
        ].map((v) => {
          const Icon = v.icon;
          return (
            <div key={v.label} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 text-muted-foreground"><Icon className="h-4 w-4" /><span className="text-sm font-medium">{v.label}</span></div>
              <div className="mt-3 flex items-baseline gap-1.5">
                <span className="text-4xl font-semibold tabular-nums">{v.val}</span>
                <span className="text-sm text-muted-foreground">{v.unit}</span>
              </div>
              <span className="mt-3 inline-flex rounded-full bg-healthy-soft px-2.5 py-1 text-xs font-medium text-healthy">{v.status}</span>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Insights() {
  return (
    <Section eyebrow="Real-time insights" title="Trends that tell a story" subtitle="Interactive charts help clinicians spot deterioration early, not after the fact.">
      <div className="rounded-3xl border border-border bg-card p-6 lg:p-8">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={heroVitals} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="insightsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(142 56% 42%)" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(142 56% 42%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(200 12% 45%)" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(200 12% 45%)" }} domain={[55, 90]} />
              <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
              <Area type="monotone" dataKey="hr" name="Heart rate" stroke="hsl(142 56% 42%)" strokeWidth={2.5} fill="url(#insightsGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Section>
  );
}

function Alerts() {
  return (
    <Section eyebrow="Alerts" title="The right alert, to the right person, at the right time" subtitle="Critical, warning and informational alerts are clearly distinguished — never lost in noise.">
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { tone: "critical", title: "Critical", desc: "Abnormal heart rate — 145 BPM", patient: "Sarah Johnson" },
          { tone: "warning", title: "Warning", desc: "Low SpO₂ — 91%", patient: "Michael Okoro" },
          { tone: "info", title: "Informational", desc: "Device synced successfully", patient: "Fatima Yusuf" },
        ].map((a) => (
          <div key={a.title} className={`rounded-2xl border bg-card p-5 ${a.tone === "critical" ? "border-critical/30" : a.tone === "warning" ? "border-warning/30" : "border-info/30"}`}>
            <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${a.tone === "critical" ? "bg-critical-soft text-critical" : a.tone === "warning" ? "bg-warning-soft text-warning" : "bg-info-soft text-info"}`}>{a.title}</span>
            <p className="mt-3 text-sm font-semibold">{a.desc}</p>
            <p className="mt-1 text-xs text-muted-foreground">{a.patient}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Telemedicine() {
  return (
    <Section eyebrow="Telemedicine" title="Care doesn't stop at the bedside" subtitle="Video consultations, secure messaging and shared records keep doctor and patient connected between visits.">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Video className="h-5 w-5" /></span>
          <h3 className="mt-4 text-lg font-semibold">Video consultations</h3>
          <p className="mt-2 text-sm text-muted-foreground">Schedule and join secure video visits directly from the patient record.</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Activity className="h-5 w-5" /></span>
          <h3 className="mt-4 text-lg font-semibold">Shared health timeline</h3>
          <p className="mt-2 text-sm text-muted-foreground">Every reading, note and consultation builds a single, coherent patient history.</p>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section eyebrow="Built for everyone" title="One platform, tailored experiences" subtitle="Doctors, patients and administrators each get a focused view of what matters to them.">
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { icon: Stethoscope, role: "For Doctors", desc: "Monitor assigned patients, review trends, manage alerts and add medical notes." },
          { icon: UserRound, role: "For Patients", desc: "Track your own vitals, view records and message your care team — simply." },
          { icon: ShieldCheck, role: "For Admins", desc: "Oversee users, devices and audit activity across the entire platform." },
        ].map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.role} className="rounded-2xl border border-border bg-card p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
              <h3 className="mt-4 text-lg font-semibold">{r.role}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{r.desc}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function Security() {
  return (
    <Section id="security" eyebrow="Security" title="Protected by design" subtitle="Security is visible but never noisy — built around role-based access and protected patient information.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: ShieldCheck, title: "Role-based access", desc: "Doctors, patients and admins see only what they should." },
          { icon: Activity, title: "Secure data transmission", desc: "Encrypted channels for every vital reading." },
          { icon: UserRound, title: "Protected patient information", desc: "Audit trails for every record access." },
          { icon: Check, title: "Authenticated access", desc: "Session handling and login protection." },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.title} className="rounded-2xl border border-border bg-card p-5">
              <Icon className="h-5 w-5 text-primary" />
              <h3 className="mt-3 text-sm font-semibold">{s.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{s.desc}</p>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
      <div className="rounded-3xl bg-primary px-6 py-14 text-center lg:px-16 lg:py-20">
        <h2 className="text-3xl font-bold tracking-tight text-primary-foreground lg:text-4xl">Start monitoring your patients today</h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">Explore the platform with demo data — no signup required.</p>
        <Link to="/login" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-foreground px-6 py-3.5 text-sm font-semibold text-primary hover:bg-primary-foreground/90">
          Get Started <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Activity className="h-4 w-4" strokeWidth={2.5} /></span>
          <span className="font-bold">Vital<span className="text-primary">Link</span></span>
        </div>
        <p className="text-sm text-muted-foreground">IoT-Enabled Telemedicine Platform · Demo prototype</p>
      </div>
    </footer>
  );
}