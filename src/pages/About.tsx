import { motion } from 'motion/react';
import { Sparkles, Flag, UsersRound, Megaphone } from 'lucide-react';

export default function About({ setCurrentPage }: { setCurrentPage: (page: string) => void, key?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="py-24 lg:py-32 bg-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h1 className="font-headline text-5xl lg:text-7xl font-extrabold text-on-surface mb-8 tracking-tight">Our Story</h1>
            <p className="text-xl text-on-surface-variant leading-relaxed mb-6">
              EmpowerNG was born out of a simple belief: <strong className="text-on-surface">talent is evenly distributed, but opportunity is not.</strong>
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              Founded in 2020 by a group of Nigerian diaspora professionals, we set out to create the infrastructure we wished we had growing up. Today, we are a nationwide movement.
            </p>
          </div>
          <div className="relative h-[500px]">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvf3UG8dMuPJ-pknbTZjS37nqsfSXjtdGv1b4xPGujf6yr1ygPBLr6OubYsSkf2NNTUqRMRwkmxNsrgf8TTQoT7Pk5vSSNg3wlqDmZ-ViVrTIdICCnabt-Ia-WhDQLXFzm1tyrC4jVPDQB4yBFeVpkT_kE75UuDQITt73h7mnLhcZfbyQOtI_hmK0H4yGzay_mb3jb-i8k3nMBxDvERpvmP4kymfao9uJwviNfVwNIF0thiUbWWShiuIBARUU6sSurYJtrJ4FrL6A" 
              alt="Students learning" 
              className="absolute top-0 right-0 w-3/4 h-3/4 object-cover rounded-[2rem] shadow-2xl z-10"
            />
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDaoJbRQIkXNqd4BNUcoLWQwLe5PbWSQ6VahqOWySIXg1VjbUMEKoOoQKwgzH35Zj6FQT9vtTBKv-ZWYx2r4CP9CGJ9Rw2JzETpDlmurjbTevf_TIOJkApFuVcYVCc0y7KQyT0TD6y_OoicKM39dPbA55NwgF_x6DDZd5OkErGnkMALjui74lG3LI4RICpigVeZe2aH3hXssYx19W_T_1NY2gDFJ6jH50PZ8mKMnvKdHIw10dhK1fEQtqiNpB3CRRxdPwSC2yjon8" 
              alt="Community gathering" 
              className="absolute bottom-0 left-0 w-2/3 h-2/3 object-cover rounded-[2rem] shadow-xl -rotate-6 border-8 border-surface"
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision (Asymmetric Bento) */}
      <section className="py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 bg-primary text-on-primary p-12 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Flag className="w-24 h-24" />
              </div>
              <h2 className="font-headline text-3xl font-bold mb-6 relative z-10">Our Mission</h2>
              <p className="text-xl leading-relaxed relative z-10">
                To equip 1 million Nigerian youth with the skills, mentorship, and resources needed to thrive in the 21st-century economy by 2030.
              </p>
            </div>
            
            <div className="md:col-span-5 bg-secondary-container text-on-secondary-container p-12 rounded-[2.5rem] relative overflow-hidden">
              <div className="absolute bottom-0 right-0 p-8 opacity-20">
                <Sparkles className="w-24 h-24" />
              </div>
              <h2 className="font-headline text-3xl font-bold mb-6 relative z-10">Our Vision</h2>
              <p className="text-lg leading-relaxed relative z-10">
                A Nigeria where every young person, regardless of their background, has the opportunity to realize their full potential and contribute to national development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-headline text-4xl font-extrabold text-on-surface mb-4">Meet the Team</h2>
            <p className="text-on-surface-variant text-lg">The passionate individuals driving our mission forward.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="group">
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-surface-container-highest">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEnI7q3MTuI9aZY7db_TdK31Cgl5GdPTwsUW2bLUv-9I4WkaOS4Q9u8lb8UmnOjNsmTJ5Zoubn_2p8EeyHnHrGTcN93DwP9_ZwKs85sO0IReOoEAuZwUyi792wJ1FwNkYTvj4ChOuk4c6Ch5OobDRvJlNZ7apBJF88gyX34zkf7BocptCWrJ-xaa9yL5H01fH5GVezqS3g-C_cJIxQogCCHdnsyvrwLcWnDfyLcBZnOhv1NCJF3Tifj2XgLXorshxCWTPt80QZB1g" alt="Dr. Folake Ojo" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface">Dr. Folake Ojo</h3>
              <p className="text-primary font-medium mb-2">Founder & Executive Director</p>
            </div>
            
            {/* Team Member 2 */}
            <div className="group">
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-surface-container-highest">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD1wGHtTPf-8ZeQtkIowMwTQHYEKAoK7iHWJVQghWbs8OusCIvcx1rTVy3088yHxWlj_-A5SseuMRsjQcoT7I1omrw0gY6MA4L5PhV8dWkBYyZuFZG5LU8vj4LQcvJ-HqDg5a70_aJy-Qx_P1MZc65RjmL9DylhhKkCngmkURKSeCJYh6r4oIlYWhuM8DNId4dwkbldG87xGFy1nPRaSJvrQxmkRDEylUZUyw6L9kPVHJ_QUTC-XuKCCewx54lfT1EAXOP2yT1grwE" alt="Chinedu Eze" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface">Chinedu Eze</h3>
              <p className="text-primary font-medium mb-2">Head of Programs</p>
            </div>
            
            {/* Team Member 3 */}
            <div className="group">
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-surface-container-highest">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvIFNeWY-8I5tQh2dkUjicSLRPyqKJ0U33fQrgIs_0vBBk3xFxeeWmwT4WP41np4SSnQeKmmJK6-cCvYWDFP2uPlCNF0_x2u1GPQBDjQYQ-cHBQxHZ6xRbXyXSnO9LG8b9YVHuXWO9ep9ukYbNOyGA3zF7X_L3mPm3nwVDjN_dVGRFz_RNsWwFKhWKmQ-lsqKt-E1LZ3EKF5EtZi3W0eye_u1_aa-sWSNeqM0LglAI8onjXPuB4RHOFxKkyblqf03NahBqkWwYXiY" alt="Aisha Bello" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface">Aisha Bello</h3>
              <p className="text-primary font-medium mb-2">Community Director</p>
            </div>
            
            {/* Team Member 4 */}
            <div className="group">
              <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 bg-surface-container-highest">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPGQAuJJ2rPmHCo78mWjasbhBAECEoEBxlSTeK53e_gF4J7hl411Sr9lmaBcnaUNddtzmIkA0VEpArxcztI4t7V2VbGJJp5ZdSawBk9ZH8yDiOv8za4y24bERszC8xW7gQKQj2EFbdtCssueeRgZQkDL1v1kJg28A_r-Hy2d3HrNfqYuH0LEV60CEljRkz7YHZeeoz1ha4UzcDUYMGPX2xrZ0Nb3W1uceg4OvJlWT8nWmaTA3MBge0midMn5YZbtSfHJ4QkD_pCK0" alt="Tunde Bakare" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              </div>
              <h3 className="font-headline text-xl font-bold text-on-surface">Tunde Bakare</h3>
              <p className="text-primary font-medium mb-2">Partnerships Lead</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
