import { motion } from 'motion/react';
import { HeartHandshake, PieChart, Send, Handshake, Network } from 'lucide-react';

export default function GetInvolved({ setCurrentPage }: { setCurrentPage: (page: string) => void, key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="relative py-24 bg-primary overflow-hidden">
        <div className="absolute inset-0 adire-pattern text-white/10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="font-headline text-5xl lg:text-6xl font-extrabold text-on-primary mb-6">Join the Movement</h1>
          <p className="text-xl text-on-primary/80 leading-relaxed">
            Whether you give your time, resources, or expertise, your contribution directly impacts the future of Nigeria.
          </p>
        </div>
      </section>

      {/* Donate & Volunteer Split */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Donate Section */}
          <div className="bg-surface-container-lowest rounded-[2.5rem] p-10 shadow-xl shadow-black/5 border border-outline-variant/10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-primary-container rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-6 h-6 text-on-primary-container" />
              </div>
              <h2 className="font-headline text-3xl font-bold text-on-surface">Donate</h2>
            </div>
            <p className="text-on-surface-variant mb-8">Your financial support funds scholarships, equipment, and community hubs.</p>
            
            <div className="grid grid-cols-3 gap-4 mb-6">
              <button className="py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-colors">₦5,000</button>
              <button className="py-3 rounded-xl bg-primary text-on-primary font-bold shadow-md">₦10,000</button>
              <button className="py-3 rounded-xl border-2 border-outline-variant/30 text-on-surface-variant font-bold hover:border-primary hover:text-primary transition-colors">₦50,000</button>
            </div>
            <div className="mb-8">
              <input type="text" placeholder="Custom Amount (₦)" className="w-full bg-surface-container-low border-none rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" />
            </div>
            <button className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline font-bold text-lg hover:bg-primary-dim transition-all shadow-lg shadow-primary/20 mb-8">
              Make a Donation
            </button>
            
            <div className="bg-surface-container-low rounded-2xl p-6 flex items-start gap-4">
              <PieChart className="w-6 h-6 text-primary shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-on-surface mb-1">Where your money goes</h4>
                <p className="text-sm text-on-surface-variant">85% directly to student programs, 10% to infrastructure, 5% to administrative costs.</p>
              </div>
            </div>
          </div>

          {/* Volunteer Section */}
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-secondary-container rounded-xl flex items-center justify-center">
                <Network className="w-6 h-6 text-on-secondary-container" />
              </div>
              <h2 className="font-headline text-3xl font-bold text-on-surface">Volunteer</h2>
            </div>
            <p className="text-on-surface-variant mb-8">Become a mentor, guest speaker, or community organizer.</p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2">First Name</label>
                  <input type="text" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-on-surface mb-2">Last Name</label>
                  <input type="text" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Email Address</label>
                <input type="email" className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-bold text-on-surface mb-2">Area of Interest</label>
                <select className="w-full bg-surface-container-lowest border border-outline-variant/30 rounded-xl px-4 py-3 text-on-surface focus:ring-2 focus:ring-primary outline-none appearance-none">
                  <option>Mentorship</option>
                  <option>Event Organization</option>
                  <option>Content Creation</option>
                  <option>Technical Training</option>
                </select>
              </div>
              <button type="button" className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-xl font-headline font-bold hover:bg-outline-variant/20 transition-all flex items-center gap-2">
                Submit Application <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
          
        </div>
      </section>

      {/* Corporate Partnership */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-stone-950 rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <Handshake className="w-16 h-16 text-emerald-400 mx-auto mb-8" />
              <h2 className="font-headline text-4xl lg:text-5xl font-extrabold text-white mb-6">Corporate Partnerships</h2>
              <p className="text-stone-400 text-lg max-w-2xl mx-auto mb-10">
                Partner with us to build a pipeline of talent for your organization while fulfilling your CSR objectives. We offer tailored partnership packages.
              </p>
              <button 
                onClick={() => setCurrentPage('about')}
                className="bg-emerald-500 text-stone-950 px-8 py-4 rounded-xl font-headline font-bold text-lg hover:bg-emerald-400 transition-all"
              >
                Contact Partnerships Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
