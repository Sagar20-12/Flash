import { type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  LockKeyhole,
  Waypoints,
  BadgeCheck,
  ServerOff,
  KeyRound,
  FileCheck2,
  RotateCcw,
  Infinity as InfinityIcon,
  FolderTree,
  Users,
  HardDriveDownload,
  Radio,
  Smartphone,
  KeySquare,
  CloudUpload,
  MonitorPlay,
  type LucideIcon,
} from 'lucide-react';
import { PageShell } from '@/components/PageShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import SoftAurora from '@/components/SoftAurora';
import { Reveal } from '@/components/Reveal';
import { AboutDev } from '@/components/landing/AboutDev';
import { Faq } from '@/components/landing/Faq';

const HOW: { n: string; title: string; body: string; icon: LucideIcon }[] = [
  { n: '01', title: 'Encrypt locally', body: 'Files are encrypted in your browser before a single byte ever leaves your device.', icon: LockKeyhole },
  { n: '02', title: 'Connect directly', body: 'A peer-to-peer channel opens between both devices. The server only introduces them — and relays ciphertext only if a direct path is blocked.', icon: Waypoints },
  { n: '03', title: 'Verify on arrival', body: 'Each chunk is authenticated as it arrives, so what lands on disk is exactly what was sent.', icon: BadgeCheck },
];

const SECURITY: { k: string; v: string; icon: LucideIcon }[] = [
  { k: 'No uploads', v: 'Files travel device to device. The relay and the optional server copy only ever hold ciphertext.', icon: ServerOff },
  { k: 'Keys stay local', v: 'The key lives in the link fragment. Servers never see it.', icon: KeyRound },
  { k: 'Tamper-evident', v: 'Every chunk is authenticated; corruption or tampering is caught instantly.', icon: FileCheck2 },
  { k: 'Resumable', v: 'Drop the connection and it continues from the gap, never from zero.', icon: RotateCcw },
];

const FEATURES: { k: string; v: string; icon: LucideIcon }[] = [
  { k: 'Any size', v: 'No file limit. Chunks are written to disk as they arrive, so a 50 GB file uses the same memory as a 5 MB one.', icon: InfinityIcon },
  { k: 'Instant link', v: 'No upload, no hashing pass. The link is ready the moment you pick files, and the download starts right away.', icon: HardDriveDownload },
  { k: 'Folders & picking', v: 'Drop a whole folder. The receiver sees the list and takes only what they need — as a folder or one zip.', icon: FolderTree },
  { k: 'Many receivers', v: 'Share one link with several people. Each gets their own encrypted stream and progress.', icon: Users },
  { k: 'Works on strict networks', v: 'If a direct connection can’t open, Flash falls back to an end-to-end encrypted relay automatically.', icon: Radio },
  { k: 'Phone friendly', v: 'Scan the QR code to receive. Install Flash and send straight from the share sheet.', icon: Smartphone },
  { k: 'Short codes', v: 'Read out 42-tiger-ocean instead of a link. Checked by a PAKE between the browsers, so the server never learns it.', icon: KeySquare },
  { k: 'Send now, they download later', v: 'Optionally keep an encrypted copy for 24 hours, so the link works after you close the tab.', icon: CloudUpload },
  { k: 'Preview while receiving', v: 'Watch a video or look at photos before the transfer has finished.', icon: MonitorPlay },
];

const ease = [0.22, 1, 0.36, 1] as const;

export function HomePage() {
  return (
    <PageShell>
      {/* ── Hero — quiet, centered editorial ─────────────────── */}
      <section className="relative flex min-h-[88vh] items-center justify-center text-center">
        {/* Full-viewport-width aurora, from under the header and fading into the page */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-14 bottom-0 left-1/2 w-screen -translate-x-1/2 [mask-image:linear-gradient(#000_75%,transparent)] sm:-top-20"
        >
          <SoftAurora
            speed={0.6}
            scale={1.5}
            brightness={1}
            color1="#f7f7f7"
            color2="#e100ff"
            bandHeight={0.5}
            bandSpread={1}
            enableMouseInteraction
            mouseInfluence={0.25}
            spectrum={1}
            colorSpeed={1}
            noiseFrequency={2.5}
            noiseAmplitude={1}
            tilt={0}
            octaveDecay={0.1}
            layerOffset={0}
            clickPulse
            intro
            lightMode={false}
          />
        </div>

        {/* Copy — centered editorial */}
        <div className="relative z-10 mx-auto max-w-5xl [text-shadow:0_0_6px_rgb(7_7_8/0.55),0_2px_28px_rgb(7_7_8/0.75)]">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="eyebrow text-[0.6875rem]! text-[var(--color-ink)] sm:text-base!"
          >
            End-to-end encrypted · peer-to-peer
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.12 }}
            className="mt-7 text-[3.75rem] leading-[1.0] tracking-[-0.025em] sm:text-[6.5rem] lg:text-[8.5rem] lg:leading-[0.95]"
          >
            Send files, <span className="serif-italic">privately.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.26 }}
            className="mx-auto mt-8 max-w-2xl text-xl font-normal leading-relaxed text-[var(--color-ink)] sm:text-2xl"
          >
            Encrypted in your browser. Streamed straight to the other device — any
            size, no cloud, no accounts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.34 }}
            className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button asChild size="lg" className="h-14 px-8 text-lg [text-shadow:none]">
              <Link to="/send">
                Send a file
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
              </Link>
            </Button>
            <Link
              to="/receive"
              className="link-ul text-lg text-[var(--color-ink)]"
            >
              Have a code? Receive
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── How it works ─────────────────────────────────────── */}
      <Section id="how">
        <SectionHead eyebrow="How it works" title="Three steps. No middlemen." />
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {HOW.map((step, i) => (
            <Reveal key={step.n} delay={i * 0.08}>
              <Card className="group/card h-full overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.04]">
                <CardContent className="relative p-7">
                  <span className="serif pointer-events-none absolute -right-1 -top-4 select-none text-[6.5rem] leading-none text-white/[0.045] transition-colors duration-300 group-hover/card:text-white/[0.07]">
                    {step.n}
                  </span>
                  <div className="relative">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[var(--color-ink)] transition-colors duration-300 group-hover/card:border-white/20">
                      <step.icon className="h-[22px] w-[22px]" strokeWidth={1.5} />
                    </span>
                    <h3 className="mt-5 font-display text-2xl">{step.title}</h3>
                    <p className="mt-3 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                      {step.body}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── Features ──────────────────────────────────────────── */}
      <Section id="features">
        <SectionHead eyebrow="Features" title="Big files, no fuss." />
        <div className="mx-auto mt-14 grid max-w-6xl gap-x-12 gap-y-10 text-left sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((item, i) => (
            <Reveal key={item.k} delay={i * 0.05}>
              <div className="h-full border-t border-white/[0.08] pt-5">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[var(--color-ink)]">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-4 text-2xl">{item.k}</h3>
                <p className="mt-2 text-lg leading-relaxed text-[var(--color-ink-soft)]">{item.v}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ── Security ──────────────────────────────────────────── */}
      <Section id="security">
        <SectionHead eyebrow="Security" title="We couldn't read your files if we tried." />
        <div className="mx-auto mt-14 grid max-w-5xl gap-x-14 gap-y-10 text-left sm:grid-cols-2">
          {SECURITY.map((item, i) => (
            <Reveal key={item.k} delay={i * 0.06}>
              <div className="flex gap-4 border-t border-white/[0.08] pt-5">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.04] text-[var(--color-ink)]">
                  <item.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="text-2xl">{item.k}</h3>
                  <p className="mt-2 text-lg leading-relaxed text-[var(--color-ink-soft)]">
                    {item.v}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Faq />
      <AboutDev />

      {/* ── Closing ──────────────────────────────────────────── */}
      <section className="py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-white/[0.02] px-8 py-20 text-center">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-48"
              style={{ background: 'radial-gradient(460px 180px at 50% 0, rgba(255,255,255,0.1), transparent 70%)' }}
            />
            <div className="relative">
              <h2 className="mx-auto max-w-3xl text-balance text-[2.75rem] leading-tight sm:text-[4rem]">
                Send something the <span className="serif-italic">quiet</span> way.
              </h2>
              <div className="mt-9 flex justify-center">
                <Button asChild size="lg" className="h-14 px-8 text-lg [text-shadow:none]">
                  <Link to="/send">
                    Send a file
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}

/** A section — spacing only, no hard divider line. */
function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 py-20 sm:py-28">
      {children}
    </section>
  );
}

function SectionHead({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mx-auto max-w-4xl text-center">
      <p className="eyebrow text-[var(--color-ink-faint)]">{eyebrow}</p>
      <h2 className="mt-4 text-balance text-[2.6rem] leading-tight sm:text-[3.75rem]">{title}</h2>
    </Reveal>
  );
}
