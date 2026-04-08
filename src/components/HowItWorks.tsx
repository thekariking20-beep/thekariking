import { motion } from 'motion/react';
import { MousePointerClick, ShoppingCart, Truck, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export const HowItWorks = () => {
  const { t } = useTranslation();

  const steps = [
    {
      icon: MousePointerClick,
      title: t('howItWorks.s1_title'),
      tamil: t('howItWorks.s1_tamil'),
      description: t('howItWorks.s1_desc'),
      color: 'bg-brand-red/10 text-brand-red',
    },
    {
      icon: ShoppingCart,
      title: t('howItWorks.s2_title'),
      tamil: t('howItWorks.s2_tamil'),
      description: t('howItWorks.s2_desc'),
      color: 'bg-brand-green/10 text-brand-green',
    },
    {
      icon: Truck,
      title: t('howItWorks.s3_title'),
      tamil: t('howItWorks.s3_tamil'),
      description: t('howItWorks.s3_desc'),
      color: 'bg-blue-500/10 text-blue-500',
    },
  ];

  return (
    <section className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center gap-6 mb-20">
          <span className="text-brand-green font-black tracking-widest uppercase text-sm">{t('howItWorks.tag')}</span>
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
            {t('howItWorks.title1')} <span className="text-gradient">{t('howItWorks.title2')}</span>
          </h2>
          <p className="text-lg text-brand-dark/60 max-w-2xl font-medium">
            {t('howItWorks.desc')}
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-brand-dark/5 -translate-y-1/2 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Icon Container */}
                <div className="relative mb-8">
                  <div className={`w-24 h-24 ${step.color} rounded-[2rem] flex items-center justify-center shadow-xl shadow-brand-dark/5 group-hover:scale-110 transition-transform duration-500 relative z-10`}>
                    <step.icon size={40} />
                  </div>
                  
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-10 h-10 bg-brand-dark text-white rounded-full flex items-center justify-center font-black text-sm border-4 border-white z-20">
                    {index + 1}
                  </div>

                  {/* Desktop Arrow */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-16 -translate-y-1/2 text-brand-dark/20">
                      <ArrowRight size={32} />
                    </div>
                  )}
                </div>

                <h3 className="text-2xl font-black text-brand-dark mb-1">{step.title}</h3>
                <p className="text-[10px] font-bold text-brand-green tracking-widest uppercase mb-4">{step.tamil}</p>
                <p className="text-brand-dark/50 font-medium leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
