import { motion } from 'motion/react';
import { Star, Quote, User } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const Testimonials = () => {
  const { t } = useTranslation();

  const testimonials = [
    {
      name: t('testimonials.t1_name'),
      location: t('testimonials.t1_loc'),
      text: t('testimonials.t1_text'),
      rating: 5,
    },
    {
      name: t('testimonials.t2_name'),
      location: t('testimonials.t2_loc'),
      text: t('testimonials.t2_text'),
      rating: 5,
    },
    {
      name: t('testimonials.t3_name'),
      location: t('testimonials.t3_loc'),
      text: t('testimonials.t3_text'),
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 px-6 bg-brand-cream relative overflow-hidden">
      {/* Decorative Quote Icons */}
      <div className="absolute top-20 left-10 text-brand-red/5 -z-10 rotate-12">
        <Quote size={200} fill="currentColor" />
      </div>
      <div className="absolute bottom-20 right-10 text-brand-green/5 -z-10 -rotate-12">
        <Quote size={200} fill="currentColor" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-6 mb-20">
          <span className="text-brand-green font-black tracking-widest uppercase text-sm">{t('testimonials.tag')}</span>
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
            {t('testimonials.title1')} <br />
            <span className="text-gradient">{t('testimonials.title2')}</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-brand-dark/5 border border-brand-dark/5 flex flex-col gap-8 group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex items-center gap-1 text-yellow-500">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-lg text-brand-dark/70 leading-relaxed font-medium italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-brand-cream border-2 border-brand-red/10 group-hover:border-brand-red transition-colors flex items-center justify-center text-brand-red">
                  <User size={24} />
                </div>
                <div>
                  <h4 className="font-black text-brand-dark">{testimonial.name}</h4>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">{testimonial.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
