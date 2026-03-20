import { BarChart2, Globe, MessageCircle } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-stone-950 dark:bg-black w-full pt-16 pb-8 border-t border-stone-800">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto px-6">
        <div className="md:col-span-1">
          <div className="font-headline text-xl font-bold text-white mb-6">EmpowerNG</div>
          <p className="text-stone-400 font-body text-sm leading-relaxed mb-6">
            Dedicated to transforming the landscape of opportunity for Nigeria's brightest minds through grassroots intervention and systemic change.
          </p>
          <div className="flex gap-4">
            <button className="text-stone-400 hover:text-emerald-400 transition-colors">
              <BarChart2 className="w-5 h-5" />
            </button>
            <button className="text-stone-400 hover:text-emerald-400 transition-colors">
              <Globe className="w-5 h-5" />
            </button>
            <button className="text-stone-400 hover:text-emerald-400 transition-colors">
              <MessageCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        <div>
          <h5 className="text-emerald-500 font-bold mb-6 text-sm uppercase tracking-widest">Initiatives</h5>
          <ul className="space-y-4">
            <li><button onClick={() => setCurrentPage('programs')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Tech Academy</button></li>
            <li><button onClick={() => setCurrentPage('programs')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Agro-Leaders</button></li>
            <li><button onClick={() => setCurrentPage('programs')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Creative Hubs</button></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-emerald-500 font-bold mb-6 text-sm uppercase tracking-widest">Quick Links</h5>
          <ul className="space-y-4">
            <li><button onClick={() => setCurrentPage('news')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Impact Reports</button></li>
            <li><button onClick={() => setCurrentPage('about')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Privacy Policy</button></li>
            <li><button onClick={() => setCurrentPage('get-involved')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Volunteer Portal</button></li>
            <li><button onClick={() => setCurrentPage('about')} className="text-stone-400 hover:text-emerald-400 transition-colors underline underline-offset-4 decoration-emerald-500/50 text-sm">Contact Us</button></li>
          </ul>
        </div>
        
        <div>
          <h5 className="text-emerald-500 font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h5>
          <p className="text-stone-400 text-sm mb-4">Stay updated on our impact and new opportunities.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-stone-900 border-none rounded-l-lg text-white text-sm w-full focus:ring-1 focus:ring-emerald-500 px-4 py-2 outline-none"
            />
            <button className="bg-emerald-600 px-4 py-2 rounded-r-lg hover:bg-emerald-500 transition-colors">
              <MessageCircle className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-stone-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-stone-400 font-body text-sm leading-relaxed opacity-80">
          © 2026 EmpowerNG. Advancing the Potential of Nigerian Youth.
        </div>
        <div className="flex gap-8 text-stone-500 text-xs">
          <span>Registration No: NGO-992-01</span>
          <span>Abuja, Nigeria</span>
        </div>
      </div>
    </footer>
  );
}
