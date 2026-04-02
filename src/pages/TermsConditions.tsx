import { motion } from 'motion/react';
import { FileText, ShoppingBag, Truck, AlertTriangle, Scale, RefreshCw, Mail } from 'lucide-react';

import React from 'react';

export default function TermsConditions() {
  React.useEffect(() => {
    document.title = "Terms & Conditions – Kari King";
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
            <FileText className="text-white" size={28} />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-3xl md:text-5xl lg:text-6xl font-black text-white tracking-tight"
          >
            Terms & <span className="text-red-500">Conditions</span>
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
              icon: FileText,
              title: 'General Terms',
              content: [
                'By accessing and using the Kari King website and services, you agree to comply with and be bound by these Terms and Conditions.',
                'Kari King reserves the right to update or modify these terms at any time without prior notice. Your continued use of the website constitutes acceptance of the revised terms.',
                'You must be at least 18 years of age to use our services or place an order.',
              ],
            },
            {
              icon: ShoppingBag,
              title: 'Orders & Payments',
              content: [
                'All orders placed through our website or WhatsApp are subject to availability and confirmation. We reserve the right to refuse or cancel any order at our discretion.',
                'Prices listed on the website are in Indian Rupees (INR) and are inclusive of applicable taxes. Prices may change without prior notice.',
                'Payment must be completed at the time of ordering via the accepted payment methods displayed on the website, or via Cash on Delivery (COD) where available.',
              ],
            },
            {
              icon: Truck,
              title: 'Delivery & Shipping',
              content: [
                'We deliver across Krishnagiri and its surrounding regions. Delivery timelines are estimates and may vary based on location and availability.',
                'Free delivery is available on orders above ₹500. Additional delivery charges may apply for orders below this threshold or for remote areas.',
                'Kari King is not liable for delays caused by unforeseen circumstances such as weather, road conditions, or public holidays.',
              ],
            },
            {
              icon: RefreshCw,
              title: 'Returns & Refunds',
              content: [
                'Due to the perishable nature of our products, we do not accept returns. However, if you receive a damaged or incorrect order, please contact us within 2 hours of delivery.',
                'Refunds or replacements will be provided at our discretion after verification. Please share photos of the issue via WhatsApp for faster resolution.',
                'Refunds, when approved, will be processed within 5–7 business days to the original payment method.',
              ],
            },
            {
              icon: AlertTriangle,
              title: 'Product Quality & Disclaimers',
              content: [
                'We take utmost care to ensure the quality and freshness of our meat products. All products are sourced from trusted local farmers and processed under strict hygiene standards.',
                'The appearance of meat products may vary slightly from images shown on the website. Product weights may have a variance of ±5%.',
                'Kari King shall not be held liable for any allergic reactions or health issues arising from the consumption of our products. Please check for allergens before consuming.',
              ],
            },
            {
              icon: Scale,
              title: 'Governing Law',
              content: [
                'These Terms & Conditions are governed by the laws of India. Any disputes arising out of these terms shall be subject to the exclusive jurisdiction of the courts in Krishnagiri, Tamil Nadu.',
                'If any provision of these terms is found to be invalid or unenforceable, the remaining provisions shall continue in full force and effect.',
              ],
            },
            {
              icon: Mail,
              title: 'Contact Us',
              content: [
                'For any queries regarding these Terms & Conditions, you can reach us through the following channels:',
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
