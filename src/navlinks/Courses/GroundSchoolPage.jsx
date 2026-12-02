import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Globe, CheckCircle, Send, 
  ChevronDown, ShieldCheck, Compass, Zap, GraduationCap 
} from 'lucide-react';
import SeoHead from '../../components/SeoHead';

// --- ASSET IMPORTS ---
import groundSchoolHero from '../../assets/new4.jpeg';
import groundImg2 from '../../assets/new2.jpeg';
import groundImg3 from '../../assets/new3.jpeg';
import groundImg5 from '../../assets/new5.jpeg';

const groundSchoolSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      "@id": "https://www.aeriuspilotacademy.com/ground-school/#course",
      "name": "DGCA Ground Classes",
      "description": "Pilot ground school covering aeronautical knowledge, aviation regulations and preparation for DGCA written examinations.",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "Aerius Pilot Academy",
        "url": "https://www.aeriuspilotacademy.com/"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.aeriuspilotacademy.com/ground-school/#webpage",
      "url": "https://www.aeriuspilotacademy.com/ground-school/",
      "name": "DGCA Ground Classes in Delhi",
      "about": {
        "@id": "https://www.aeriuspilotacademy.com/ground-school/#course"
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.aeriuspilotacademy.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Ground School",
          "item": "https://www.aeriuspilotacademy.com/ground-school/"
        }
      ]
    }
  ]
};

const GroundSchoolPage = () => {
  const headerRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    fullName: '',
    course: 'Select Course (e.g. DGCA, EASA)',
    phone: '',
    requirements: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const recipient = "director@aeriuspilotacademy.com";
    const subject = encodeURIComponent(`Ground School Enrollment - ${formData.fullName}`);
    const body = encodeURIComponent(
      `Full Name: ${formData.fullName}\n` +
      `Course: ${formData.course}\n` +
      `Phone: ${formData.phone}\n` +
      `Specific Requirements: ${formData.requirements}`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const authorities = [
    {
      title: "DGCA (India)",
      subtitle: "Mastering the Indian Skies",
      desc: "The gateway to an Indian CPL. Deep-dive coaching into Air Navigation, Aviation Meteorology, Air Regulations, and Technical subjects focusing on the latest DGCA question patterns.",
      tags: ["Air Navigation", "Meteorology", "Regulations"]
    },
    {
      title: "EASA (Europe)",
      subtitle: "The Gold Standard of Theory",
      desc: "Globally recognized for depth and rigor. Structured training for 13 EASA ATPL/CPL subjects, emphasizing safety and technical precision required for European airspace.",
      tags: ["13 ATPL Subjects", "European Standards", "Safety"]
    },
    {
      title: "FAA (USA)",
      subtitle: "The World’s Largest Market",
      desc: "Focus on practical application and American airspaces. Modules cover Federal Aviation Regulations (FARs) to advanced cross-country planning.",
      tags: ["FARs", "Cross-Country", "FAA Written"]
    },
    {
      title: "SACAA (South Africa)",
      subtitle: "African Certification",
      desc: "Specialized ground classes tailored to regulatory requirements and navigational nuances of the South African aviation environment.",
      tags: ["Navigation", "SACAA Rules", "Southern Hemisphere"]
    },
    {
      title: "TCCA (Canada)",
      subtitle: "North American Training",
      desc: "Covers PSTAR, CPL, and INRAT requirements, focusing on high-level meteorological and regulatory knowledge needed for Canadian skies.",
      tags: ["PSTAR", "INRAT", "Canadian Weather"]
    },
    {
      title: "NZCAA (New Zealand)",
      subtitle: "Precision in the Pacific",
      desc: "Unique understanding of island meteorology and performance charts. Targeted classes to handle the Kiwi syllabus with confidence.",
      tags: ["Island Weather", "Performance Charts", "NZCAA"]
    }
  ];

  const faqs = [
    {
      q: "What subjects are covered in DGCA Ground Classes in Delhi?",
      a: "Our DGCA CPL Ground Classes cover Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific, and RTR (Radio Telephony Restricted) preparation."
    },
    {
      q: "How long does DGCA ground school take to complete?",
      a: "The structured DGCA ground training batch typically spans 2 to 3 months of intensive classroom instruction, mock exams, and doubt-clearing sessions."
    },
    {
      q: "Can beginners with no prior aviation background join Ground School?",
      a: "Yes. Candidates who have completed 10+2 with Physics and Mathematics can join our DGCA Ground Classes in Delhi directly and build strong conceptual foundations."
    },
    {
      q: "Does Aerius help with DGCA Computer Number and eGCA registration?",
      a: "Yes, we guide cadets step-by-step through Board Verification, Police Verification, Class 2 and Class 1 Medicals, DGCA Pariksha Computer Number, and eGCA profile creation."
    }
  ];

  return (
    <div className="bg-[#f8f9fa] font-sans text-[#1a2e6e] antialiased">
      <SeoHead
        title="DGCA Ground Classes in Delhi | Pilot Ground School – Aerius"
        description="Join DGCA Ground Classes in Delhi at Aerius Pilot Academy. Build your aviation knowledge, prepare for DGCA written exams and take the first step towards your commercial pilot career."
        keywords="DGCA Ground Classes in Delhi, DGCA Ground School, Pilot Ground School, DGCA CPL Ground Classes, DGCA Exam Preparation, Pilot Training in Delhi, Aviation Ground Classes, Commercial Pilot Training."
        canonical="https://www.aeriuspilotacademy.com/ground-school-in-delhi"
        robots="index, follow"
        ogTitle="DGCA Ground Classes in Delhi | Pilot Ground School – Aerius"
        ogDescription="Join DGCA Ground Classes in Delhi at Aerius Pilot Academy. Build your aviation knowledge, prepare for DGCA written exams and take the first step towards your commercial pilot career."
        ogUrl="https://www.aeriuspilotacademy.com/ground-school/"
        twitterTitle="DGCA Ground Classes in Delhi | Aerius Pilot Academy"
        twitterDescription="Prepare for your aviation career with DGCA Ground Classes at Aerius Pilot Academy. Build your knowledge and prepare for DGCA written examinations."
        schema={groundSchoolSchema}
      />

      {/* --- HERO SECTION --- */}
      <section ref={headerRef} className="relative h-[70vh] flex items-center overflow-hidden bg-[#1a2e6e]">
        <motion.div className="absolute inset-0" style={{ y }}>
          <img
            src={groundSchoolHero}
            alt="DGCA Ground Classes at Aerius Pilot Academy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2e6e] via-[#1a2e6e]/70 to-transparent" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-1 w-12 bg-[#e21d1d]" />
              <span className="text-white text-xs font-black uppercase tracking-[0.4em]">The Foundation of Flight</span>
            </div>
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-black uppercase italic leading-[0.9]">
              DGCA Ground Classes <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>in Delhi</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-8 space-y-16">
            {/* H2: Professional Pilot Ground School at Aerius */}
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-8 tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2">
                Professional Pilot Ground School at Aerius
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 font-medium mb-6">
                At Aerius Pilot Academy, we believe the cockpit is an office where knowledge is as critical as skill. 
                Our Ground School in Delhi is a high-performance training hub designed to bridge the gap between complex 
                aeronautical theory and practical flight deck application.
              </p>
            </div>

            {/* H2: What Will You Learn in Ground School? */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2">
                What Will You Learn in Ground School?
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                {authorities.map((auth, idx) => (
                  <motion.div 
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-2 h-8 bg-[#e21d1d]" />
                        <h3 className="text-xl font-black uppercase italic tracking-tighter">{auth.title}</h3>
                      </div>
                      <h4 className="text-[#e21d1d] text-xs font-black uppercase tracking-widest mb-4">{auth.subtitle}</h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-6 font-medium">{auth.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {auth.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-gray-100 px-3 py-1 rounded-full font-bold text-[#1a2e6e] uppercase">{tag}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* H2: DGCA Examination Preparation */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2">
                DGCA Examination Preparation
              </h2>
              <p className="text-gray-600 leading-relaxed font-medium">
                Focused classroom coaching aligned with DGCA Pariksha exam standards covering Air Navigation, Aviation Meteorology, Air Regulations, Technical General, Technical Specific, and RTR (A) radio telephony.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <img
                  src={groundImg2}
                  alt="Pilot ground school training for aspiring pilots"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
                <img
                  src={groundImg3}
                  alt="Aviation instructor teaching DGCA ground classes in delhi"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
                <img
                  src={groundImg5}
                  alt="Commercial pilot ground training in Delhi"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
              </div>
            </div>

            {/* H2: Why Choose Aerius Pilot Academy? */}
            <div className="bg-[#1a2e6e] text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden">
              <BookOpen className="absolute -bottom-10 -right-10 text-white opacity-5" size={300} />
              <h2 className="text-3xl font-black uppercase mb-8 italic text-[#e21d1d]">Why Choose Aerius Pilot Academy?</h2>
              
              <div className="grid md:grid-cols-2 gap-8 relative z-10">
                {[
                  { icon: <Globe />, title: "6 Global Authorities", text: "Coaching for India, USA, Europe, Canada, NZ, and SA under one roof." },
                  { icon: <Zap />, title: "Modern Pedagogy", text: "Using visual aids and cockpit simulators to make theory come alive." },
                  { icon: <Compass />, title: "Mock Exam Series", text: "Rigorous testing under real conditions to ensure you are 'Result Ready'." },
                  { icon: <ShieldCheck />, title: "Global Flexibility", text: "Choose your destination without worrying about theory hurdles." }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="text-[#e21d1d]">{item.icon}</div>
                    <h3 className="font-black uppercase tracking-tight italic">{item.title}</h3>
                    <p className="text-sm opacity-80 font-medium leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* H2: Our Pilot Training Roadmap */}
            <div className="space-y-8">
              <h2 className="text-3xl font-black uppercase italic tracking-tighter border-b-4 border-[#e21d1d] w-fit pb-2">
                Our Pilot Training Roadmap
              </h2>
              <div className="space-y-8 border-l-2 border-gray-200 ml-4 pl-8 relative">
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#e21d1d] rounded-full border-4 border-white shadow-sm" />
                  <h3 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 1: DGCA Ground Classes &amp; Clearances (2–3 Months)</h3>
                  <div className="mt-3 grid sm:grid-cols-2 gap-2 text-xs font-bold text-gray-500 uppercase">
                    {["Class 2 & Class 1 Medical", "DGCA Computer Number", "eGCA Profile Setup", "DGCA Written Exams"].map((item) => (
                      <div key={item} className="flex items-center gap-2">
                        <CheckCircle size={14} className="text-[#e21d1d] shrink-0" /> {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#1a2e6e] rounded-full border-4 border-white shadow-sm" />
                  <h3 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 2: Flying Training (12–15 Months)</h3>
                  <p className="text-sm text-gray-600 mt-2 font-medium">
                    Complete structured flight hours in India or with our partner flight schools in USA, Spain, Australia, New Zealand, Philippines, South Africa, or Brazil.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#e21d1d] rounded-full border-4 border-white shadow-sm" />
                  <h3 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 3: Licence Conversion &amp; Airline Prep</h3>
                  <p className="text-sm text-gray-600 mt-2 font-medium">
                    DGCA licence conversion checks, Type Rating (A320 / B737), and airline interview preparation.
                  </p>
                </div>
              </div>
            </div>

            {/* H2: Your Journey Towards Becoming a Commercial Pilot */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2 mb-6">
                Your Journey Towards Becoming a Commercial Pilot
              </h2>
              <p className="text-gray-600 leading-relaxed font-medium">
                Clearing your DGCA ground exams early gives you complete clarity before flying training begins. With experienced airline and naval instructors mentoring every batch in Delhi, Aerius Pilot Academy equips you to pass examinations on your first attempt and step confidently into commercial pilot training.
              </p>
            </div>
          </div>

          {/* --- SIDEBAR FORM --- */}
          <div className="lg:col-span-4">
            <div className="sticky top-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border-t-8 border-[#e21d1d]">
              <div className="text-center mb-8">
                <GraduationCap className="mx-auto text-[#1a2e6e] mb-4" size={48} />
                <h3 className="text-2xl font-black uppercase italic tracking-tighter">Enroll in Theory</h3>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Start Your Academic Journey</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" 
                  name="fullName"
                  required
                  placeholder="Full Name" 
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm" 
                />
                <select 
                  name="course"
                  value={formData.course}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm text-gray-500 font-bold"
                >
                  <option disabled>Select Course (e.g. DGCA, EASA)</option>
                  <option value="DGCA - India">DGCA - India</option>
                  <option value="EASA - Europe">EASA - Europe</option>
                  <option value="FAA - USA">FAA - USA</option>
                  <option value="Other">Other</option>
                </select>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="Phone Number" 
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm" 
                />
                <textarea 
                  name="requirements"
                  placeholder="Any specific requirements?" 
                  rows="4" 
                  value={formData.requirements}
                  onChange={handleInputChange}
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm"
                ></textarea>
                <button type="submit" className="w-full bg-[#1a2e6e] text-white font-black py-5 rounded-2xl uppercase tracking-widest hover:bg-[#e21d1d] transition-colors flex items-center justify-center gap-3">
                  Get Syllabus <Send size={18} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-black uppercase text-center mb-10 md:mb-16 italic tracking-tighter">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left transition-all"
                >
                  <span className={`font-black uppercase text-xs md:text-sm tracking-tight ${openFaq === i ? 'text-[#e21d1d]' : 'text-[#1a2e6e]'}`}>{faq.q}</span>
                  <ChevronDown size={20} className={`transform transition-transform ${openFaq === i ? 'rotate-180 text-[#e21d1d]' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="p-6 pt-0 text-gray-600 leading-relaxed font-medium text-xs md:text-[15px] border-t border-white">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default GroundSchoolPage;
