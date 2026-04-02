import { motion } from 'motion/react';
import { Leaf, ShieldCheck, Truck, Heart, Award, Zap } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: '100% Organic Feed',
    tamil: 'இயற்கை தீவனம்',
    description: 'Our livestock is raised on natural, chemical-free organic feed for pure taste and health.',
    color: 'bg-brand-green/10 text-brand-green',
  },
  {
    icon: ShieldCheck,
    title: 'Hygienic Processing',
    tamil: 'சுத்தமான முறை',
    description: 'State-of-the-art facility ensuring the highest standards of cleanliness and safety.',
    color: 'bg-brand-red/10 text-brand-red',
  },
  {
    icon: Truck,
    title: 'Express Delivery',
    tamil: 'வேகமான விநியோகம்',
    description: 'Fresh from farm to your doorstep within hours of processing. No storage, just fresh.',
    color: 'bg-blue-500/10 text-blue-500',
  },
  {
    icon: Award,
    title: 'Natural Breed',
    tamil: 'நாட்டு இனம்',
    description: 'We only source local, natural breeds that are resilient and nutrient-rich.',
    color: 'bg-orange-500/10 text-orange-500',
  },
];

export const WhyChooseUs = () => {
  return (
    <section id="why-us" className="py-24 px-6 relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/5 rounded-full blur-3xl -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <span className="text-brand-green font-black tracking-widest uppercase text-sm">The Kari King Promise</span>
              <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
                Why Choose <br />
                <span className="text-gradient">Kari King?</span>
              </h2>
            </div>
            
            <p className="text-lg text-brand-dark/60 leading-relaxed max-w-lg">
              We are not just a meat shop; we are a bridge between the hardworking 
              farmers of Tamil Nadu and your kitchen. Our commitment is to pure, 
              unadulterated food.
            </p>

            <div className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-xl shadow-brand-red/5 border border-brand-red/5">
              <div className="w-16 h-16 bg-brand-red rounded-2xl flex items-center justify-center text-white shrink-0">
                <Heart size={32} fill="currentColor" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-brand-dark">Loved by 10k+ Families</h4>
                <p className="text-sm text-brand-dark/50 font-medium">Trusted for quality and freshness across the state.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-brand-dark/5 border border-brand-dark/5 hover:border-brand-green/20 transition-all group"
              >
                <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon size={28} />
                </div>
                <h3 className="text-xl font-black text-brand-dark mb-1">{feature.title}</h3>
                <p className="text-[10px] font-bold text-brand-green tracking-widest uppercase mb-4">{feature.tamil}</p>
                <p className="text-sm text-brand-dark/50 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
