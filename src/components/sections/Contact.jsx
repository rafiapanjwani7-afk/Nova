import React, { useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Send, AlertCircle, Loader2 } from 'lucide-react';
import { submitContactMessage } from '../../services/contactService';
import Swal from 'sweetalert2';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export const Contact = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const containerRef = useRef(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useGSAP(() => {
    gsap.from('.contact-animate', {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 75%',
      },
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: 'power3.out',
    });
  }, { scope: containerRef });

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Swal.fire({
        title: 'Validation Error',
        text: 'Please fill in all required fields correctly before submitting.',
        icon: 'error',
        confirmButtonColor: '#A78BFA',
        background: isDark ? '#12101C' : '#FFFFFF',
        color: isDark ? '#F7F4FF' : '#0F172A',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const result = await submitContactMessage(formData);
      
      if (result.success) {
        Swal.fire({
          title: 'Message Sent!',
          text: 'Thank you for reaching out. Your message has been successfully stored.',
          icon: 'success',
          confirmButtonColor: '#A78BFA',
          background: isDark ? '#12101C' : '#FFFFFF',
          color: isDark ? '#F7F4FF' : '#0F172A',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(result.error || 'Failed to submit message.');
      }
    } catch (err) {
      Swal.fire({
        title: 'Submission Failed',
        text: err.message || 'An unexpected error occurred. Please try again.',
        icon: 'error',
        confirmButtonColor: '#A78BFA',
        background: isDark ? '#12101C' : '#FFFFFF',
        color: isDark ? '#F7F4FF' : '#0F172A',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  return (
    <section ref={containerRef} id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          
          <div className="contact-animate text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#A78BFA] block mb-3">
              Get In Touch
            </span>
            <h2 className={`font-heading text-3xl sm:text-5xl font-extrabold ${isDark ? 'text-[#F7F4FF]' : 'text-slate-900'}`}>
              Have an Idea? Let's Create Something.
            </h2>
          </div>

          <form onSubmit={handleSubmit} className={`contact-animate p-8 sm:p-10 rounded-2xl border ${
            isDark ? 'bg-[#12101C] border-white/10' : 'bg-white border-slate-200 shadow-md'
          }`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-[#A5A0B5]' : 'text-slate-700'}`}>
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className={`w-full px-4 py-3 rounded-xl outline-none border transition-colors ${
                    isDark
                      ? 'bg-[#080710] border-white/10 text-white focus:border-[#A78BFA]'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-600'
                  }`}
                />
                {errors.name && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.name}</p>}
              </div>

              <div>
                <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-[#A5A0B5]' : 'text-slate-700'}`}>
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className={`w-full px-4 py-3 rounded-xl outline-none border transition-colors ${
                    isDark
                      ? 'bg-[#080710] border-white/10 text-white focus:border-[#A78BFA]'
                      : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-600'
                  }`}
                />
                {errors.email && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.email}</p>}
              </div>
            </div>

            <div className="mb-6">
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-[#A5A0B5]' : 'text-slate-700'}`}>
                Subject
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry"
                className={`w-full px-4 py-3 rounded-xl outline-none border transition-colors ${
                  isDark
                    ? 'bg-[#080710] border-white/10 text-white focus:border-[#A78BFA]'
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-600'
                }`}
              />
              {errors.subject && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.subject}</p>}
            </div>

            <div className="mb-8">
              <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-[#A5A0B5]' : 'text-slate-700'}`}>
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your project vision..."
                className={`w-full px-4 py-3 rounded-xl outline-none border transition-colors resize-none ${
                  isDark
                    ? 'bg-[#080710] border-white/10 text-white focus:border-[#A78BFA]'
                    : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-purple-600'
                }`}
              />
              {errors.message && <p className="text-rose-400 text-xs mt-1 flex items-center gap-1"><AlertCircle size={12}/>{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-wider bg-gradient-to-r from-[#A78BFA] to-[#C084FC] text-[#080710] hover:opacity-95 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>Sending Message... <Loader2 className="animate-spin" size={16} /></>
              ) : (
                <>Send Message <Send size={16} /></>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
};