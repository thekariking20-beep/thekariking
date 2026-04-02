import { motion } from 'motion/react';
import { Shield, Eye, Lock, Server, UserCheck, Mail } from 'lucide-react';

import React from 'react';

export default function PrivacyPolicy() {
  React.useEffect(() => {
    document.title = "Privacy Policy – Kari King";
  }, []);
  return (
    <section className="min-h-screen bg-[#050505]">
      {/* Hero */}
      <div className="relative py-24 md:py-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-950 to-red-950/20" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,0,0,0.1),transparent_70%)]" />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center shadow-[0_0_40px_rgba(220,38,38,0.3)]"
          >
            <Shield className="text-white" size={28} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight"
          >
            Privacy <span className="text-red-500">Policy</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-4 text-gray-400 text-base md:text-lg font-medium"
          >
            Last updated: April 2025
          </motion.p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 pb-24">
        <div className="space-y-12">
          {[
            {
              icon: Eye,
              title: 'Information We Collect',
              content: [
                'When you visit our website or place an order, we may collect personal information including your name, email address, phone number, delivery address, and payment details.',
                'We also automatically collect certain information about your device, including your IP address, browser type, and browsing patterns on our website.',
              ],
            },
            {
              icon: Lock,
              title: 'How We Use Your Information',
              content: [
                'We use your personal information to process and deliver your orders, communicate with you about your orders, and provide customer support.',
                'Your information helps us improve our website, personalize your shopping experience, and send you promotional communications (only with your consent).',
                'We may use your phone number to send order updates via WhatsApp or SMS.',
              ],
            },
            {
              icon: Server,
              title: 'Data Storage & Security',
              content: [
                'Your personal data is stored securely on encrypted servers. We implement industry-standard security measures to protect your information from unauthorized access.',
                'We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law.',
              ],
            },
            {
              icon: UserCheck,
              title: 'Your Rights',
              content: [
                'You have the right to access, correct, or delete your personal information at any time. You can also opt out of marketing communications.',
                'To exercise any of these rights, please contact us at thekariking20@gmail.com or call +91 63808 86374.',
              ],
            },
            {
              icon: Shield,
              title: 'Third-Party Sharing',
              content: [
                'We do not sell, trade, or rent your personal information to third parties. We may share your data with trusted delivery partners solely for order fulfillment.',
                'We may disclose your information if required by law or to protect our rights and the safety of our users.',
              ],
            },
            {
              icon: Mail,
              title: 'Contact Us',
              content: [
                'If you have any questions or concerns about this Privacy Policy, please reach out to us:',
                '📧 Email: thekariking20@gmail.com',
                '📞 Phone: +91 94427 35406 / +91 63808 86374',
                '📍 Address: Chinnabatakanapalli, Soolagiri TK, Krishnagiri - 635119, Tamil Nadu',
              ],
            },
          ].map((section, i) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
              className="bg-white/[0.03] border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center">
                  <section.icon className="text-red-500" size={20} />
                </div>
                <h2 className="text-white font-black text-xl md:text-2xl tracking-tight">{section.title}</h2>
              </div>
              <div className="space-y-3">
                {section.content.map((para, j) => (
                  <p key={j} className="text-gray-400 text-sm md:text-base leading-relaxed font-medium">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
