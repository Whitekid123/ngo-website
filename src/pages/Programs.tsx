import { motion } from 'motion/react';
import { ArrowRight, MapPin, Calendar, Users, Briefcase } from 'lucide-react';

export default function Programs({ setCurrentPage }: { setCurrentPage: (page: string) => void, key?: string }) {
  const programs = [
    {
      id: 1,
      title: "Tech Academy",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA71ygruQRDqULhAScWftlsAZaD6_xHl0bO9ojVW6KHqw8ZOfeo5WsKRf4-KZ39SWJ7sxYaPh2R21jUVfKCyA6AYmR3GwWcaLfO5UkawLg9gOYwwajd1v69WDa6bEBzifoV0p6zsgQB1_YQqYkFrip7GMTHP15zbrrLDUvZM091SnLw_wSfU-pJTd8dTz_YFbckETGNwWpZlUHlyUyasCabKjesFOpUo7PP-GLHzXVKge0Ov3uDo6ryq9b1qOLBA9Vl8H-m_0UqzPU",
      description: "A 6-month intensive bootcamp covering software engineering, data science, and product design. Includes guaranteed internship placement.",
      location: "Lagos & Abuja",
      duration: "6 Months",
      capacity: "500 Students/Cohort",
      tags: ["Coding", "Design", "Data"]
    },
    {
      id: 2,
      title: "Agro-Leaders Initiative",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtfPYUj9cEJxipvxM-bTYLcGVDpRtH1Vacxg6wkR_Pmf_cgXpzmVmoj19EeJyF4q5yiN0t1c7UflZUmMU06t9tlsM5ErB07It9mOI4vX_UkvUMwArSaB2sIKVnQfjTjBwSm4eK7Ss-cFAaOC2VF6AmVvsbaXX0fh5dQrx8A4r5NX6NekzKgMSI13gCOPyEPhx_XmqpKbrSN4kTMoxd9QW_Iic3x-ofaX7mr6G-NIwqeb3yw6wAxqSNv2prJBnjXyuhb_Xrlxa4Kpw",
      description: "Modernizing agriculture through technology. Training young farmers in sustainable practices, supply chain management, and agritech.",
      location: "Kano & Enugu",
      duration: "9 Months",
      capacity: "300 Farmers/Cohort",
      tags: ["Agriculture", "Sustainability", "Business"]
    },
    {
      id: 3,
      title: "Creative Hubs",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDxQvSQ6Sbw3SBLL2_P-mRPnW5WHujsJI72yqpTM6jKGl0MdvWGmVsYCIDADUWIVKLPi5EuE8jzQrX1t4HANNf-cAW0j5eHOd6qRj-IcGc2TJTMvPYCUs25mjFB_kZhKBlOm3cAqXPRT43ajsEC92gPXESnwobMYP2xKYQSub2V1RXJArUchw4VBU2GZZvo7qWFbkTYWbnJXpN3K4TIeGdO9uGhXX3IuF7NLAFB8igUXVcnq6vz7xkNP3St1TquWWDWQ1A_1AdWJQU",
      description: "Incubators for writers, filmmakers, and artists. Providing equipment, studio space, and monetization strategies for creatives.",
      location: "Port Harcourt",
      duration: "3 Months",
      capacity: "150 Creatives/Cohort",
      tags: ["Arts", "Media", "Entrepreneurship"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="relative py-24 bg-surface-container-highest overflow-hidden">
        <div className="absolute inset-0 adire-pattern text-primary/5"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h1 className="font-headline text-5xl lg:text-6xl font-extrabold text-on-surface mb-6">Our Programs</h1>
          <p className="text-xl text-on-surface-variant leading-relaxed">
            Designed with industry experts to bridge the skills gap and prepare Nigerian youth for the global economy.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {programs.map((program, index) => (
              <motion.div 
                key={program.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-surface-container-lowest rounded-[2rem] overflow-hidden shadow-lg shadow-black/5 border border-outline-variant/10 flex flex-col"
              >
                <div className="h-64 relative overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    {program.tags.map(tag => (
                      <span key={tag} className="bg-white/90 backdrop-blur text-primary text-xs font-bold px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="font-headline text-2xl font-bold text-on-surface mb-4">{program.title}</h3>
                  <p className="text-on-surface-variant mb-8 flex-grow">{program.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <MapPin className="w-4 h-4 text-primary" /> {program.location}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <Calendar className="w-4 h-4 text-primary" /> {program.duration}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-on-surface-variant">
                      <Users className="w-4 h-4 text-primary" /> {program.capacity}
                    </div>
                  </div>
                  
                  <button 
                    onClick={() => setCurrentPage('get-involved')}
                    className="w-full bg-primary-container text-on-primary-container py-3 rounded-xl font-headline font-bold hover:bg-primary hover:text-on-primary transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Enroll */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-4">How to Enroll</h2>
            <p className="text-on-surface-variant text-lg">A simple, transparent process to start your journey.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[2px] bg-outline-variant/20 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-primary text-on-primary rounded-full flex items-center justify-center text-3xl font-black font-headline mb-6 shadow-xl shadow-primary/20">1</div>
              <h3 className="font-headline text-xl font-bold mb-3">Application</h3>
              <p className="text-on-surface-variant">Submit your online application with your portfolio or statement of interest.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center text-3xl font-black font-headline mb-6 shadow-xl shadow-secondary-container/20">2</div>
              <h3 className="font-headline text-xl font-bold mb-3">Interview</h3>
              <p className="text-on-surface-variant">Shortlisted candidates will be invited for a virtual or in-person interview.</p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-tertiary-container text-on-tertiary-container rounded-full flex items-center justify-center text-3xl font-black font-headline mb-6 shadow-xl shadow-tertiary-container/20">3</div>
              <h3 className="font-headline text-xl font-bold mb-3">Onboarding</h3>
              <p className="text-on-surface-variant">Welcome to EmpowerNG! Begin your orientation and meet your mentors.</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
