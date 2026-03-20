import { motion } from 'motion/react';
import { Calendar, ArrowRight, User } from 'lucide-react';

export default function News({ setCurrentPage }: { setCurrentPage: (page: string) => void, key?: string }) {
  const articles = [
    {
      id: 1,
      title: "EmpowerNG Launches New Tech Hub in Kano",
      excerpt: "Expanding our reach to Northern Nigeria, the new facility will train 500 students annually in software development and data science.",
      date: "March 15, 2026",
      author: "Media Team",
      category: "Expansion",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA71ygruQRDqULhAScWftlsAZaD6_xHl0bO9ojVW6KHqw8ZOfeo5WsKRf4-KZ39SWJ7sxYaPh2R21jUVfKCyA6AYmR3GwWcaLfO5UkawLg9gOYwwajd1v69WDa6bEBzifoV0p6zsgQB1_YQqYkFrip7GMTHP15zbrrLDUvZM091SnLw_wSfU-pJTd8dTz_YFbckETGNwWpZlUHlyUyasCabKjesFOpUo7PP-GLHzXVKge0Ov3uDo6ryq9b1qOLBA9Vl8H-m_0UqzPU"
    },
    {
      id: 2,
      title: "Agro-Leaders Initiative Graduates First Cohort",
      excerpt: "Over 300 young farmers have successfully completed the 9-month program, equipped with modern sustainable farming techniques.",
      date: "February 28, 2026",
      author: "Program Director",
      category: "Impact",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfPYUj9cEJxipvxM-bTYLcGVDpRtH1Vacxg6wkR_Pmf_cgXpzmVmoj19EeJyF4q5yiN0t1c7UflZUmMU06t9tlsM5ErB07It9mOI4vX_UkvUMwArSaB2sIKVnQfjTjBwSm4eK7Ss-cFAaOC2VF6AmVvsbaXX0fh5dQrx8A4r5NX6NekzKgMSI13gCOPyEPhx_XmqpKbrSN4kTMoxd9QW_Iic3x-ofaX7mr6G-NIwqeb3yw6wAxqSNv2prJBnjXyuhb_Xrlxa4Kpw"
    },
    {
      id: 3,
      title: "Partnership Announcement: Global Tech Corp",
      excerpt: "We are thrilled to announce a $2M grant from Global Tech Corp to fund scholarships for women in our Tech Academy.",
      date: "February 10, 2026",
      author: "Partnerships",
      category: "Partnerships",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxQvSQ6Sbw3SBLL2_P-mRPnW5WHujsJI72yqpTM6jKGl0MdvWGmVsYCIDADUWIVKLPi5EuE8jzQrX1t4HANNf-cAW0j5eHOd6qRj-IcGc2TJTMvPYCUs25mjFB_kZhKBlOm3cAqXPRT43ajsEC92gPXESnwobMYP2xKYQSub2V1RXJArUchw4VBU2GZZvo7qWFbkTYWbnJXpN3K4TIeGdO9uGhXX3IuF7NLAFB8igUXVcnq6vz7xkNP3St1TquWWDWQ1A_1AdWJQU"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="pb-24"
    >
      {/* Hero */}
      <section className="relative py-24 bg-surface-container-highest overflow-hidden">
        <div className="absolute inset-0 adire-pattern text-primary/5"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="font-headline text-5xl lg:text-6xl font-extrabold text-on-surface mb-6">Latest News & Updates</h1>
          <p className="text-xl text-on-surface-variant leading-relaxed">
            Stay informed about our latest programs, partnerships, and the incredible impact our alumni are making across Nigeria.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-headline text-3xl font-bold mb-8">Featured Story</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-lg shadow-black/5 border border-outline-variant/10">
            <div className="h-64 lg:h-auto relative">
              <img src={articles[0].image} alt={articles[0].title} className="w-full h-full object-cover" />
              <div className="absolute top-6 left-6 bg-primary text-on-primary text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider">
                {articles[0].category}
              </div>
            </div>
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-on-surface-variant mb-4">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {articles[0].date}</span>
                <span className="flex items-center gap-1"><User className="w-4 h-4" /> {articles[0].author}</span>
              </div>
              <h3 className="font-headline text-3xl lg:text-4xl font-bold text-on-surface mb-6 leading-tight">
                {articles[0].title}
              </h3>
              <p className="text-on-surface-variant text-lg mb-8 leading-relaxed">
                {articles[0].excerpt}
              </p>
              <button className="flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all w-fit">
                Read Full Story <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent News Grid */}
      <section className="py-12 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="font-headline text-3xl font-bold mb-8">Recent News</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article, index) => (
              <motion.div 
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-md shadow-black/5 border border-outline-variant/10 flex flex-col group"
              >
                <div className="h-56 relative overflow-hidden">
                  <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {article.category}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-4 text-xs text-on-surface-variant mb-3">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                  </div>
                  <h3 className="font-headline text-xl font-bold text-on-surface mb-3 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm mb-6 flex-grow">
                    {article.excerpt}
                  </p>
                  <button className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all w-fit mt-auto">
                    Read More <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Newsletter Signup */}
      <section className="py-16 bg-surface-container-low mt-12">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-headline text-3xl font-bold text-on-surface mb-4">Never Miss an Update</h2>
          <p className="text-on-surface-variant mb-8">Subscribe to our newsletter to get the latest news, impact stories, and opportunities delivered directly to your inbox.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-grow bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none"
              required
            />
            <button type="submit" className="bg-primary text-on-primary px-8 py-3 rounded-xl font-headline font-bold hover:bg-primary-dim transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </motion.div>
  );
}
