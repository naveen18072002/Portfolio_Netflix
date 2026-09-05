import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);

  // React Form State tracking
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    subject: '',
    message: '',
    permission: false,
  });

  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Auto-dismiss toast after 4 seconds
  useEffect(() => {
    if (!showToast) return;
    const timer = setTimeout(() => setShowToast(false), 4000);
    return () => clearTimeout(timer);
  }, [showToast]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Parallax translation for background text
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '16%']);

  // Handle input changes dynamically
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value,
    }));
  };

  // Handle form submission logic
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.permission) {
      setStatus('error');
      setFeedbackMsg('Please accept the contact permission checkbox.');
      return;
    }

    setStatus('loading');
    setFeedbackMsg('');

    // Web3Forms Access Key
    const accessKey ='6aaf3111-f405-4e66-8517-555b6ce8f09e';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: `${formData.firstName} ${formData.lastName}`.trim() || formData.firstName,
          email: formData.email,
          subject: formData.subject || `New Portfolio Message from ${formData.firstName}`,
          message: formData.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFeedbackMsg(`Thanks ${formData.firstName}! Your message has been sent successfully.`);
        setToastMessage(`Thanks ${formData.firstName}! Your message has been sent successfully.`);
        setShowToast(true);
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          subject: '',
          message: '',
          permission: false,
        });
      } else {
        setStatus('error');
        setFeedbackMsg(result.message || 'Failed to send message. Please try again or email directly.');
      }
    } catch (error) {
      console.error('Email send error:', error);
      setStatus('error');
      setFeedbackMsg('Network error while sending. Please contact naveenkumarrnk6677@gmail.com directly.');
    }
  };

  return (
    <>
    <section
      ref={ref}
      id="contact"
      className="relative w-full min-h-screen bg-[#050505] text-white py-20 md:py-28 px-4 sm:px-6 md:px-12 lg:px-16 flex flex-col justify-center select-none overflow-hidden"
    >
      {/* Background Cinematic Red Ambient Glow */}
      <div className="absolute top-1/3 -left-20 w-[600px] h-[600px] bg-red-600/10 rounded-full blur-[170px] pointer-events-none z-0"></div>
      <div className="absolute bottom-10 -right-20 w-[600px] h-[600px] bg-red-900/15 rounded-full blur-[170px] pointer-events-none z-0"></div>

      {/* Huge Background Parallax Netflix Watermark Text */}
      <motion.div
        style={{ y }}
        className="absolute top-0 left-0 w-full h-full flex flex-col justify-start items-center overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-10"
      >
        <h1
          className="text-[24vw] leading-[0.75] font-black text-red-600 uppercase tracking-tighter select-none scale-y-[1.4] origin-top"
          style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
        >
          CONTACT
        </h1>
      </motion.div>

      <div className="relative z-10 w-full space-y-8 md:space-y-10">
        {/* Section Header with Netflix Metadata */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
          <div className="flex flex-col items-start space-y-4">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-black/80 backdrop-blur-2xl border border-red-600/40 text-xs font-mono uppercase tracking-widest text-white shadow-2xl">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping"></span>
              <span className="text-red-500 font-bold">CONTACT</span>
              
            </div>

            <h2 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tighter text-white leading-[0.95] uppercase">
              GET IN TOUCH <br className="hidden sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-700 drop-shadow-[0_0_35px_rgba(229,9,20,0.5)]">
                LET'S COLLABORATE
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-white/60">
            <span className="px-3 py-1 bg-green-950/60 border border-green-500/40 rounded text-green-400 font-bold flex items-center gap-1.5 text-[11px] sm:text-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
              AVAILABLE FOR HIRE
            </span>
          </div>
        </div>

        {/* Direct Channels & Coordinates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 w-full">
          {/* Email Card */}
          <a
            href="mailto:naveenkumarrnk6677@gmail.com"
            className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0e0e0e]/90 border border-white/10 hover:border-red-600/50 backdrop-blur-2xl transition-all duration-300 group flex items-center justify-between shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">EMAIL</p>
                <p className="text-xs sm:text-sm font-mono font-bold text-white group-hover:text-red-400 transition-colors mt-0.5 truncate">
                  naveenkumarrnk6677@gmail.com
                </p>
              </div>
            </div>
          </a>

          {/* Phone Card */}
          <a
            href="tel:+917397114035"
            className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0e0e0e]/90 border border-white/10 hover:border-red-600/50 backdrop-blur-2xl transition-all duration-300 group flex items-center justify-between shadow-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">PHONE / WHATSAPP</p>
                <p className="text-xs sm:text-sm font-mono font-bold text-white group-hover:text-red-400 transition-colors mt-0.5 truncate">
                  +91 7397114035
                </p>
              </div>
            </div>
          </a>

          {/* Location Card */}
          <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0e0e0e]/90 border border-white/10 hover:border-red-600/50 backdrop-blur-2xl transition-all duration-300 group flex items-center justify-between shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 group-hover:scale-110 group-hover:bg-red-600 group-hover:text-white transition-all shadow-[0_0_15px_rgba(229,9,20,0.3)] shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">LOCATION</p>
                <p className="text-xs sm:text-sm font-mono font-bold text-white group-hover:text-red-400 transition-colors mt-0.5 truncate">
                  Cuddalore, Tamil Nadu
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Centered Glassmorphic Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full bg-[#0e0e0e]/95 backdrop-blur-2xl border border-white/10 rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 lg:p-14 shadow-2xl relative overflow-hidden group hover:border-red-600/50 transition-all duration-500"
        >
          {/* Internal Top Crimson Accent Line */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-6 sm:gap-8 w-full">
            {/* Form Fields Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-8 w-full items-stretch">
              {/* Left Column (Inputs) */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="w-full bg-white/[0.03] border border-white/10 focus:border-red-600 rounded-xl px-4 py-3 sm:py-3.5 text-base sm:text-sm focus:outline-none transition-all placeholder-white/25 text-white font-mono focus:ring-1 focus:ring-red-600/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    required
                    className="w-full bg-white/[0.03] border border-white/10 focus:border-red-600 rounded-xl px-4 py-3 sm:py-3.5 text-base sm:text-sm focus:outline-none transition-all placeholder-white/25 text-white font-mono focus:ring-1 focus:ring-red-600/50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
                    Subject / Project Scope
                  </label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack Development / Hiring Inquiry"
                    className="w-full bg-white/[0.03] border border-white/10 focus:border-red-600 rounded-xl px-4 py-3 sm:py-3.5 text-base sm:text-sm focus:outline-none transition-all placeholder-white/25 text-white font-mono focus:ring-1 focus:ring-red-600/50"
                  />
                </div>
              </div>

              {/* Right Column (Message Textarea) */}
              <div className="lg:col-span-6 flex flex-col">
                <label className="block text-xs font-mono uppercase tracking-widest text-white/60 mb-2">
                  Message Details <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your project, timeline, and architectural requirements..."
                  required
                  className="w-full flex-1 min-h-[160px] sm:min-h-[190px] bg-white/[0.03] border border-white/10 focus:border-red-600 rounded-xl p-4 text-base sm:text-sm focus:outline-none transition-all placeholder-white/25 text-white font-mono resize-none leading-relaxed focus:ring-1 focus:ring-red-600/50"
                ></textarea>
              </div>
            </div>

            {/* Feedback Alert Message */}
            {feedbackMsg && (
              <div
                className={`p-4 rounded-xl border text-xs font-mono flex items-center gap-3 transition-all duration-300 ${
                  status === 'success'
                    ? 'bg-green-950/60 border-green-500/40 text-green-400 shadow-[0_0_20px_rgba(34,197,94,0.15)]'
                    : 'bg-red-950/60 border-red-500/40 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.15)]'
                }`}
              >
                {status === 'success' ? (
                  <svg className="w-5 h-5 flex-shrink-0 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5 flex-shrink-0 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                <span>{feedbackMsg}</span>
              </div>
            )}

            {/* Bottom Row: Checkbox Permission & Submit Button */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-4 border-t border-white/10 mt-1">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="permission"
                  checked={formData.permission}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-white/30 bg-transparent text-red-600 focus:ring-0 cursor-pointer"
                  style={{ accentColor: '#E50914' }}
                />
                <label htmlFor="permission" className="text-xs text-white/70 font-light cursor-pointer select-none">
                  I consent to direct communication regarding this inquiry.
                </label>
              </div>

              <button
                type="submit"
                disabled={status === 'loading'}
                className={`w-full sm:w-auto px-8 py-3.5 rounded-xl bg-red-600 text-white font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all duration-300 group shadow-[0_0_20px_rgba(229,9,20,0.6)] ${
                  status === 'loading'
                    ? 'opacity-70 cursor-not-allowed'
                    : 'hover:bg-red-700 hover:scale-105 active:scale-95 cursor-pointer'
                }`}
              >
                {status === 'loading' ? (
                  <>
                    <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <svg
                      className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>

      {/* Toast Notification - Fixed top-right */}
      <div
        className={`fixed top-6 right-6 z-[9999] max-w-sm w-full transition-all duration-500 ease-out pointer-events-none ${
          showToast
            ? 'translate-x-0 opacity-100'
            : 'translate-x-[120%] opacity-0'
        }`}
      >
        <div className="pointer-events-auto flex items-start gap-3 px-5 py-4 rounded-2xl bg-[#0e0e0e]/95 backdrop-blur-2xl border border-green-500/40 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_20px_rgba(34,197,94,0.15)]">
          {/* Success Icon */}
          <div className="w-9 h-9 rounded-xl bg-green-500/15 border border-green-500/30 flex items-center justify-center shrink-0 mt-0.5">
            <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          {/* Message */}
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-widest text-green-400/80 mb-0.5">Message Sent</p>
            <p className="text-sm font-medium text-white/90 leading-snug">{toastMessage}</p>
          </div>
          {/* Close Button */}
          <button
            onClick={() => setShowToast(false)}
            className="pointer-events-auto p-1 rounded-lg text-white/40 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        {/* Auto-dismiss progress bar */}
        {showToast && (
          <div className="mt-1 mx-4 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-green-500 to-green-400 rounded-full"
              style={{
                animation: 'toast-progress 4s linear forwards',
              }}
            />
          </div>
        )}
      </div>

      {/* Toast progress bar animation */}
      <style>{`
        @keyframes toast-progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </>
  );
};

export default Contact;