import { motion } from 'motion/react';
import { ArrowRight, Award, Users, Brain, Star, CheckCircle2 } from 'lucide-react';

interface HomeProps {
  setCurrentPage: (page: string) => void;
  key?: string;
}

export default function Home({ setCurrentPage }: HomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <section className="relative pt-16 pb-20 lg:pt-32 lg:pb-32 overflow-hidden bg-surface">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-7 z-10"
          >
            <span className="inline-block px-4 py-1.5 bg-secondary-container text-on-secondary-container rounded-full text-sm font-bold font-headline mb-6">
              FUELING NIGERIA'S FUTURE
            </span>
            <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.1] mb-8">
              Empowering the <span className="text-primary italic">Next Generation</span> of Nigerian Leaders
            </h1>
            <p className="text-lg lg:text-xl text-on-surface-variant max-w-xl mb-10 leading-relaxed">
              Bridging the gap between potential and opportunity through mentorship, vocational skills, and transformative leadership training.
            </p>
            <div className="flex flex-wrap gap-4">
              <button onClick={() => setCurrentPage('get-involved')} className="bg-primary text-on-primary px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-primary-dim transition-all shadow-lg shadow-primary/10">
                Join Us
              </button>
              <button onClick={() => setCurrentPage('about')} className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-surface-container-highest transition-all flex items-center gap-2">
                View Our Impact <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoYltZbNsMgOGP-z8UUHLqv-BcT4_aA6V-oe2WH4z6QPbbfiRM2P787_ejdPSxwJnNymm9z0vcVlVVcfRoA4WMUJFONYcrzqrugsUSdtPlVKEfBRJKa1wJoYJuAJ37rntCPc0kNZ2qNzQ-CHQmGJaTmsNf5WgB6GfHSaLiM0lW_mo-Tw9FQZ7CksGEheP8jkSV8oR_pHQC0lB-RpSkJSLah2IB6JhTT6TV_MEsz5vFlYGeADje9ct8nfc77Djn0qohXCi6HBW-430" 
                alt="Young Nigerian students collaborating" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
            </div>
            {/* Accent Elements */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-secondary-container/30 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-container/40 rounded-full blur-3xl -z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Impact Stats (Bento Style) */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 bg-primary p-12 rounded-[2.5rem] relative overflow-hidden flex flex-col justify-between min-h-[400px]">
              <div className="adire-pattern-img absolute inset-0 opacity-5"></div>
              <div className="relative z-10">
                <h2 className="font-headline text-on-primary text-4xl lg:text-5xl font-extrabold mb-4">Driving Real Change Across Nigeria</h2>
                <p className="text-on-primary/80 max-w-md text-lg">Our data-driven approach ensures that every youth in our program gains measurable growth in their chosen career path.</p>
              </div>
              <div className="relative z-10 grid grid-cols-2 gap-8 mt-12">
                <div>
                  <div className="text-5xl font-black text-primary-container font-headline">15k+</div>
                  <div className="text-on-primary font-bold mt-2">Students Mentored</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-primary-container font-headline">4.2k</div>
                  <div className="text-on-primary font-bold mt-2">Jobs Created</div>
                </div>
              </div>
            </div>
            
            <div className="bg-secondary-container p-12 rounded-[2.5rem] flex flex-col justify-center items-center text-center">
              <div className="w-20 h-20 bg-white/30 rounded-full flex items-center justify-center mb-6">
                <Award className="w-10 h-10 text-on-secondary-container" />
              </div>
              <div className="text-6xl font-black text-on-secondary-container font-headline mb-2">98%</div>
              <div className="text-on-secondary-container font-bold text-xl uppercase tracking-widest">Success Rate</div>
              <p className="text-on-secondary-container/70 mt-4 text-sm font-medium">Of graduates either employed or starting their own ventures within 6 months.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="font-headline text-4xl lg:text-5xl font-extrabold text-on-surface tracking-tight mb-6">Transformative Programs</h2>
              <p className="text-on-surface-variant text-lg">We provide a holistic ecosystem of support tailored to the unique challenges of Nigerian youth.</p>
            </div>
            <button onClick={() => setCurrentPage('programs')} className="text-primary font-headline font-bold text-lg flex items-center gap-2 group">
              Explore All Programs <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Program Card 1 */}
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/10 group">
              <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 text-on-primary-container" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Mentorship</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">One-on-one guidance from established industry leaders across Africa and the globe.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Career Pathing
                </li>
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Personal Branding
                </li>
              </ul>
            </div>
            
            {/* Program Card 2 */}
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/10 group">
              <div className="w-16 h-16 bg-secondary-container rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Brain className="w-8 h-8 text-on-secondary-container" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Skill Acquisition</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">Hands-on training in high-demand technical and vocational fields from coding to sustainable farming.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary" /> Digital Literacy
                </li>
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-secondary" /> Technical Trades
                </li>
              </ul>
            </div>
            
            {/* Program Card 3 */}
            <div className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-shadow border border-outline-variant/10 group">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">Leadership</h3>
              <p className="text-on-surface-variant leading-relaxed mb-8">Nurturing the ethical and civic mindset required to lead communities and organizations effectively.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Civic Engagement
                </li>
                <li className="flex items-center gap-2 text-on-surface-variant font-medium">
                  <CheckCircle2 className="w-4 h-4 text-primary" /> Strategy & Governance
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Success Story */}
      <section className="py-24 bg-surface-container-low overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-surface-container-lowest rounded-[3rem] overflow-hidden flex flex-col lg:flex-row items-stretch shadow-2xl shadow-black/5">
            <div className="lg:w-1/2 min-h-[400px] relative">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJcMlO7rhjNkqhV2mALppI9quYXOfQcNIB0hBTVFNU6m30T45taTxERrpsc2-Va7ZYLxRp_f02l03zxTi6tAPbcnzjEM_n6HbVZJF4Q6fHnJmHHZJ-lGclIfNETYNHDViK_Mj7czWkF1iRqhQSBiytv6Yp74XPre6oXxUVEngxbYq-9VO7fGGBg3ZSusfQnNFZ7pYYyex0xRK5BPibHVTLaRkrBAps7Q02U4Pui1Utz3gZiTO0yJnfwTwUDGAxTDWIYLqQ-c1cWLk" 
                alt="Success Story - Amara" 
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
            <div className="lg:w-1/2 p-12 lg:p-20 flex flex-col justify-center">
              <span className="font-headline font-bold text-primary tracking-widest uppercase mb-4 block">Alumni Spotlight</span>
              <h3 className="font-headline text-4xl lg:text-5xl font-extrabold text-on-surface mb-6 italic">
                "EmpowerNG didn't just give me a skill; they gave me a voice and the confidence to lead my community."
              </h3>
              <div className="flex items-center gap-6 mb-10">
                <div className="w-14 h-[1px] bg-outline-variant"></div>
                <div>
                  <div className="text-xl font-headline font-bold text-on-surface">Amara Nwosu</div>
                  <div className="bg-secondary-container px-3 py-1 rounded-full text-xs font-bold text-on-secondary-container mt-1 inline-block">Tech Entrepreneur</div>
                </div>
              </div>
              <button onClick={() => setCurrentPage('news')} className="bg-primary-container text-on-primary-container px-8 py-3 rounded-full font-headline font-bold hover:bg-primary hover:text-on-primary transition-all self-start">
                Read Amara's Journey
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h4 className="font-headline font-bold text-on-surface-variant/60 uppercase tracking-[0.2em] mb-12 text-sm">Backed by Visionary Partners</h4>
          <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            <div className="font-headline text-2xl font-black text-on-surface">AFRICORP</div>
            <div className="font-headline text-2xl font-black text-on-surface">Lagos Hub</div>
            <div className="font-headline text-2xl font-black text-on-surface">GLOBAL YOUTH</div>
            <div className="font-headline text-2xl font-black text-on-surface">Heritage Trust</div>
            <div className="font-headline text-2xl font-black text-on-surface">TEK-NG</div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
