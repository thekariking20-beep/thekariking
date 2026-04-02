import { motion } from 'motion/react';
import { Star, Quote, User } from 'lucide-react';

const testimonials = [
  {
    name: 'Ramesh Kumar',
    location: 'Chennai',
    text: 'The quality of country chicken is unmatched. It tastes exactly like the ones we used to get in our village. Highly recommended!',
    rating: 5,
    image: 'https://picsum.photos/seed/user1/100/100',
  },
  {
    name: 'Priya Dharshini',
    location: 'Madurai',
    text: 'I have been ordering milk and eggs for my kids. The freshness is visible. No more chemical-laden products for my family.',
    rating: 5,
    image: 'https://picsum.photos/seed/user2/100/100',
  },
  {
    name: 'Senthil Nathan',
    location: 'Coimbatore',
    text: 'Hygienic processing and express delivery. The mutton was tender and fresh. Kari King is now my go-to for all meat needs.',
    rating: 5,
    image: 'https://picsum.photos/seed/user3/100/100',
  },
];

export const Testimonials = () => {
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
          <span className="text-brand-green font-black tracking-widest uppercase text-sm">Customer Stories</span>
          <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-tight">
            Trusted by <br />
            <span className="text-gradient">Thousands of Families</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-brand-dark/5 border border-brand-dark/5 flex flex-col gap-8 group hover:-translate-y-2 transition-all duration-500"
            >
              <div className="flex items-center gap-1 text-yellow-500">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-lg text-brand-dark/70 leading-relaxed font-medium italic">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-brand-cream border-2 border-brand-red/10 group-hover:border-brand-red transition-colors">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-black text-brand-dark">{t.name}</h4>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
