import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import { Send, Mail, ShieldCheck, Terminal, AlertCircle } from 'lucide-react';

const GithubIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 24 }) => (
  <svg
    height={size}
    width={size}
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 24 }) => (
  <svg
    height={size}
    width={size}
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 24 }) => (
  <svg
    height={size}
    width={size}
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [logs, setLogs] = useState<string[]>([]);

  const appendLog = (msg: string, delay: number) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setLogs((prev) => [...prev, `[LOG] ${msg}`]);
        resolve();
      }, delay);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus('error');
      return;
    }

    setStatus('sending');
    setLogs([]);

    await appendLog('Establishing transport socket handshake...', 100);
    await appendLog('Resolving target: contact_endpoint_aditya.sys...', 200);
    await appendLog('Encoding payload with AES-256-GCM cipher keys...', 200);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify({
          access_key: '6c7a6d7e-fc4d-4aaf-8823-79e0aeb08d50',
          name,
          email,
          message,
          from_name: 'Portfolio Contact Form'
        })
      });

      await appendLog('Verifying anti-bot token signatures...', 150);
      await appendLog('Broadcasting network payload...', 200);

      const data = await res.json();
      if (data.success) {
        await appendLog('Transmission acknowledged by remote server (200 OK).', 200);
        setStatus('success');
      } else {
        await appendLog(`Error: ${data.message || 'Transmission failed'}`, 200);
        setStatus('error');
      }
    } catch (err) {
      void err;
      await appendLog('Transmission failed: Network connection error.', 200);
      setStatus('error');
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setLogs([]);
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24 w-full overflow-hidden">
      <div className="w-[92%] sm:w-[90%] max-w-5xl mx-auto z-10 relative">
        {/* Heading */}
        <div className="text-left mb-10 sm:mb-16 space-y-2">
          <p className="text-[11px] sm:text-xs font-mono text-accent uppercase tracking-widest">// NETWORKING PROTOCOLS...</p>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Connect & Transmit
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-xl">
            Transmit an encrypted packet message or ping my developer portals across the global network index.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Column: Glass contact details and Social cards */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5 sm:gap-6">
            <SpotlightCard className="p-5 sm:p-6 text-left flex-1" spotlightColor="rgba(0, 240, 255, 0.08)">
              <div className="space-y-6">
                <div className="border-b border-white/5 pb-3">
                  <h3 className="text-xs sm:text-sm font-semibold text-white uppercase tracking-wider font-mono">
                    Direct Portals
                  </h3>
                </div>

                <div className="space-y-3.5 sm:space-y-4">
                  <a
                    href="mailto:adityabhiste23@gmail.com"
                    className="flex items-center gap-3 sm:gap-4 group p-3 rounded-xl bg-zinc-950/40 border border-white/5 hover:border-accent-cyan/30 hover:bg-zinc-900/60 transition-all duration-300 min-h-[44px] touch-target"
                  >
                    <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 group-hover:text-accent-cyan transition-colors shrink-0">
                      <Mail size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono text-zinc-500 uppercase">Secure Email</p>
                      <p className="text-xs text-white font-mono truncate">adityabhiste23@gmail.com</p>
                    </div>
                  </a>

                  <div className="flex items-center gap-3 sm:gap-4 p-3 rounded-xl bg-zinc-950/40 border border-white/5 min-h-[44px]">
                    <div className="p-2.5 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 shrink-0">
                      <Terminal size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-zinc-500 uppercase">Response Latency</p>
                      <p className="text-xs text-emerald-400 font-mono flex items-center gap-1.5 mt-0.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                        &lt; 24 HOURS
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>

            {/* Social Grid */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <a
                href="https://github.com/adityabhiste12"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/70 text-center flex justify-center items-center min-h-[64px] touch-target"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                  <GithubIcon className="text-zinc-400 group-hover:text-white transition-colors" size={22} />
                  <span className="text-[9px] sm:text-[10px] font-mono text-zinc-500 tracking-wider">GITHUB</span>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/aditya-bhiste-11831a387"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/70 text-center flex justify-center items-center min-h-[64px] touch-target"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                  <LinkedinIcon className="text-zinc-400 group-hover:text-accent-cyan transition-colors" size={22} />
                  <span className="text-[9px] sm:text-[10px] font-mono text-zinc-500 tracking-wider">LINKEDIN</span>
                </div>
              </a>

              <a
                href="https://www.instagram.com/its_aditya_.25?igsh=Z205YmU5MWtwdnlz"
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-900/40 p-4 sm:p-5 backdrop-blur-md transition-all duration-300 hover:border-white/10 hover:bg-zinc-900/70 text-center flex justify-center items-center min-h-[64px] touch-target"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex flex-col items-center gap-1.5 sm:gap-2">
                  <InstagramIcon className="text-zinc-400 group-hover:text-pink-500 transition-colors" size={22} />
                  <span className="text-[9px] sm:text-[10px] font-mono text-zinc-500 tracking-wider">INSTAGRAM</span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Encrypted Transmission Form Card */}
          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 text-left h-full" spotlightColor="rgba(170, 59, 255, 0.08)">
              <AnimatePresence mode="wait">
                {status !== 'success' && status !== 'sending' ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="flex items-center justify-between border-b border-white/5 pb-3">
                      <h3 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
                        Transmit encrypted message
                      </h3>
                      <span className="text-[9px] font-mono text-zinc-500 bg-white/2 border border-white/5 px-2 py-0.5 rounded">
                        SECURE_GCM
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase">IDENTIFIER (NAME)</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Sender Name"
                          className="w-full bg-zinc-950/80 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent/40 font-mono transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-mono text-zinc-500 uppercase">RETURN_ADDRESS (EMAIL)</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="sender@domain.com"
                          className="w-full bg-zinc-950/80 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent/40 font-mono transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono text-zinc-500 uppercase">ENCRYPTED_PAYLOAD (MESSAGE)</label>
                      <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type message transmission..."
                        rows={4}
                        className="w-full bg-zinc-950/80 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-accent/40 font-mono transition-colors resize-none"
                      />
                    </div>

                    {status === 'error' && (
                      <div className="flex items-center gap-2 text-red-400 text-xs font-mono bg-red-950/10 border border-red-500/10 p-3 rounded-xl">
                        <AlertCircle size={14} />
                        ALL TELEMETRY FIELDS MUST BE ENCODED.
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-accent to-accent-purple text-white font-semibold text-xs uppercase tracking-wider py-3.5 rounded-xl hover:shadow-[0_0_20px_rgba(170,59,255,0.4)] transition-all"
                    >
                      Transmit Socket Package
                      <Send size={12} />
                    </button>
                  </motion.form>
                ) : status === 'sending' ? (
                  <motion.div
                    key="sending-logs"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col justify-between h-full space-y-6"
                  >
                    <div className="border-b border-white/5 pb-3 flex justify-between items-center">
                      <h3 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
                        BROADCAST_TELEMETRY.SH
                      </h3>
                      <span className="text-[8px] font-mono text-accent animate-pulse">TRANSMITTING...</span>
                    </div>

                    <div className="bg-black/95 border border-white/5 rounded-xl p-4 font-mono text-[10px] text-left text-zinc-400 space-y-1.5 h-64 overflow-y-auto no-scrollbar">
                      {logs.map((log, idx) => (
                        <div key={idx} className="flex gap-2">
                          <span className="text-zinc-600">&gt;</span>
                          <span>{log}</span>
                        </div>
                      ))}
                      <div className="flex gap-2 items-center">
                        <span className="text-zinc-600">&gt;</span>
                        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-ping" />
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-card"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center space-y-6 py-12"
                  >
                    <div className="p-4 rounded-full bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.15)]">
                      <ShieldCheck size={44} />
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-white font-mono uppercase tracking-widest">
                        Transmission Acknowledged
                      </h3>
                      <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
                        Secure telemetry packets successfully routed. Your message payload has been encrypted and deposited into my index inbox.
                      </p>
                    </div>

                    <button
                      onClick={handleReset}
                      className="border border-white/10 hover:border-white/20 bg-zinc-950/40 text-zinc-400 hover:text-white font-mono text-xs uppercase tracking-wider px-6 py-2.5 rounded-full transition-all"
                    >
                      Close connection [Ctrl+C]
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
