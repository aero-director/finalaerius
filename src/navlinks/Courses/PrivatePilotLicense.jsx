import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  UserCheck, Award, ChevronDown, 
  CircleCheck, Send, PlaneTakeoff, Clock, Navigation, Compass
} from 'lucide-react';
import SeoHead from '../../components/SeoHead';

// --- ASSET IMPORTS ---
import courseImg from '../../assets/PPL-IMG.webp';
import pplImg2 from '../../assets/gallery1.webp';
import pplImg3 from '../../assets/gallery2.webp';
import pplImg4 from '../../assets/new1.jpeg';

const pplSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Course",
      "@id": "https://www.aeriuspilotacademy.com/private-pilot/#course",
      "name": "Private Pilot License (PPL) Training",
      "description": "Private Pilot Licence training covering single-engine aircraft handling, flight manoeuvres and solo flying.",
      "timeRequired": "P12W",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "Aerius Pilot Academy",
        "url": "https://www.aeriuspilotacademy.com/"
      }
    },
    {
      "@type": "WebPage",
      "@id": "https://www.aeriuspilotacademy.com/private-pilot/#webpage",
      "url": "https://www.aeriuspilotacademy.com/private-pilot/",
      "name": "Private Pilot License Training",
      "about": {
        "@id": "https://www.aeriuspilotacademy.com/private-pilot/#course"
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
          "name": "Private Pilot",
          "item": "https://www.aeriuspilotacademy.com/private-pilot/"
        }
      ]
    }
  ]
};

const PrivatePilotLICENCE = () => {
  const headerRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const recipient = "director@aeriuspilotacademy.com";
    const subject = encodeURIComponent(`PPL Enquiry - ${formData.name}`);
    
    const body = encodeURIComponent(
      `Hello Aerius Team,\n\n` +
      `I am interested in the Private Pilot Licence (PPL) program.\n\n` +
      `--- ENQUIRY DETAILS ---\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Message: ${formData.message}\n\n` +
      `Please get back to me with further details.`
    );

    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  };

  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const faqs = [
    { 
      q: "What is a Private Pilot Licence (PPL)?", 
      a: "A PPL allows you to fly an aircraft for personal, non-commercial use." 
    },
    { 
      q: "What are the eligibility requirements for a PPL?", 
      a: "You must be at least 17 years old for issuance, have completed 10th grade, and hold a Class II Medical certificate." 
    },
    { 
      q: "How long does it take to complete PPL training?", 
      a: "Training typically requires 40-50 hours of flight time and around 12 weeks depending on individual progress." 
    },
    { 
      q: "What topics are covered in PPL training?", 
      a: "Topics include flight fundamentals, navigation, emergency procedures, and flight regulations." 
    },
    { 
      q: "Do I need to know English for PPL training?", 
      a: "Yes, proficiency in English is required for understanding instructions and communications." 
    }
  ];

  return (
    <div className="bg-[#f8f9fa] font-sans text-[#1a2e6e] antialiased">
      <SeoHead
        title="Private Pilot License (PPL) Training | Aerius Pilot Academy"
        description="Enroll in Private Pilot License (PPL) Training at Aerius Pilot Academy. Learn aircraft handling, flight manoeuvres and solo flying skills through structured pilot training."
        keywords="Private Pilot License, Private Pilot License Training, PPL Course, PPL Training, Private Pilot Training, Private Pilot Licence Course, Single Engine Pilot Training, Private Flying Licence."
        canonical="https://www.aeriuspilotacademy.com/private-pilot-in-delhi"
        robots="index, follow"
        ogTitle="Private Pilot License (PPL) Training in Delhi | Aerius Pilot Academy"
        ogDescription="Enroll in Private Pilot License (PPL) Training at Aerius Pilot Academy. Learn aircraft handling, flight manoeuvres and solo flying skills through structured pilot training in delhi."
        ogUrl="https://www.aeriuspilotacademy.com/private-pilot/"
        twitterTitle="Private Pilot License (PPL) Training in Delhi | Aerius Pilot Academy"
        twitterDescription="Explore Private Pilot License training at Aerius Pilot Academy. Develop aircraft handling, flight manoeuvring and solo flying skills."
        schema={pplSchema}
      />

      {/* --- PARALLAX HERO SECTION --- */}
      <section ref={headerRef} className="relative h-[60vh] md:h-[70vh] flex items-center overflow-hidden bg-[#1a2e6e]">
        <motion.div className="absolute inset-0" style={{ y }}>
          <img
            src={courseImg}
            alt="Private Pilot License training at Aerius Pilot Academy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2e6e] via-[#1a2e6e]/80 lg:via-[#1a2e6e]/60 to-transparent" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 w-full relative z-10">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
               <div className="h-1 w-8 md:w-12 bg-[#e21d1d]" />
               <span className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.2em] md:tracking-[0.4em]">Personal Aviation</span>
            </div>
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-black uppercase italic leading-[0.9] md:leading-[0.88]">
              Private Pilot License <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>(PPL) Training</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <section className="py-12 md:py-24 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          
          {/* LEFT COLUMN: CONTENT */}
          <div className="lg:col-span-8 space-y-12 md:space-y-16">
            
            {/* H2: What Is a Private Pilot License? */}
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-6 md:mb-8 tracking-tighter italic">
                What Is a Private Pilot License?
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-gray-700 font-medium mb-6">
                A Private Pilot Licence (PPL) allows individuals to operate an aircraft for personal use, without pay. It provides essential knowledge and skills for future pilot training, enabling flights day and night in visual conditions.
              </p>
            </div>

            {/* H2: Private Pilot Training at Aerius Pilot Academy */}
            <div className="bg-gray-50 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
               <h2 className="text-2xl md:text-3xl font-black uppercase mb-6 md:mb-8 tracking-tighter italic">
                 Private Pilot Training at Aerius Pilot Academy
               </h2>
               <h3 className="text-lg md:text-xl font-black uppercase mb-4 flex items-center gap-3">
                 <UserCheck className="text-[#e21d1d]" /> Prerequisites
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 "Applicant must be at least 17 years of age",
                 "Applicant must hold a Class 2 Medical",
                 "Experience— Not less than 40 hrs of flight time",
                 "Medical Fitness— Approved practitioner certificate",
                 "Education— 10th or equivalent Examination",
                 "Skill— Examiner competency check within 6 months",
                 "Proficiency in reading/speaking English"
               ].map((item, i) => (
                 <div key={i} className="flex gap-3 items-start p-2">
                   <CircleCheck size={18} className="text-[#1a2e6e] shrink-0 mt-1" />
                   <span className="text-sm font-bold text-gray-600">{item}</span>
                 </div>
               ))}
              </div>
            </div>

            {/* H2: What Will You Learn During PPL Training? */}
            <div className="bg-[#1a2e6e] text-white p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] shadow-xl relative overflow-hidden">
               <Compass className="absolute -bottom-10 -right-10 text-white opacity-5" size={200} />
               <h2 className="text-2xl md:text-3xl font-black uppercase mb-4 italic text-[#e21d1d]">
                 What Will You Learn During PPL Training?
               </h2>
               <p className="mb-8 opacity-90 leading-relaxed font-medium text-sm md:text-base">
                To obtain a PPL Licence, candidates must pass DGCA PPL exams in the following core aviation subjects:
               </p>
               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {["Air Regulations", "Aviation Meteorology", "Air Navigation", "Technical General", "Technical Specific"].map((sub, i) => (
                    <div key={i} className="bg-white/10 p-4 rounded-xl border border-white/10 backdrop-blur-sm">
                       <span className="text-[10px] md:text-xs font-black uppercase tracking-widest">{sub}</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* H2: Single-Engine Flight Training & Gallery */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
                Single-Engine Flight Training
              </h2>
              <p className="text-base leading-relaxed text-gray-700 font-medium">
                Master single-engine aircraft handling, pre-flight checklists, cockpit instrumentation, and safe cross-country navigation under the supervision of experienced flight instructors.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <img
                  src={pplImg2}
                  alt="private pilot training in delhi"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100 shadow-sm"
                />
                <img
                  src={pplImg3}
                  alt="pilot flight training in delhi"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100 shadow-sm"
                />
                <img
                  src={pplImg4}
                  alt="pilot training in delhi"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100 shadow-sm"
                />
              </div>
            </div>

            {/* H2: Flight Manoeuvres and Solo Flying */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
                Flight Manoeuvres and Solo Flying
              </h2>
              <p className="text-base leading-relaxed text-gray-700 font-medium">
                Students progress from dual-instruction circuits, stalls, steep turns, and emergency procedures to confident solo flights and solo cross-country legs.
              </p>
            </div>

            {/* H2: Private Pilot License Course Duration */}
            <div className="space-y-8 md:space-y-10">
              <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
                Private Pilot License Course Duration
              </h2>
              <div className="space-y-10 border-l-2 border-gray-100 ml-2 md:ml-4 pl-6 md:pl-8 relative">
                 <div className="relative">
                    <div className="absolute -left-[33px] md:-left-[41px] top-0 w-4 h-4 md:w-5 md:h-5 bg-[#e21d1d] rounded-full border-4 border-white shadow-sm" />
                    <h3 className="font-black uppercase text-[#1a2e6e] text-lg md:text-xl">Stage 1: Ground Classes (2-3 months)</h3>
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
                        {["Board Verification", "Police Verification", "Class 2 Medical", "EGCA Profile", "DGCA Written Exams"].map((item, i) => (
                          <div key={i} className="text-[10px] md:text-[12px] font-bold text-gray-500 flex items-center gap-2 uppercase">
                             <div className="w-1 h-1 bg-[#e21d1d] rounded-full" /> {item}
                          </div>
                        ))}
                    </div>
                 </div>

                 <div className="relative">
                    <div className="absolute -left-[33px] md:-left-[41px] top-0 w-4 h-4 md:w-5 md:h-5 bg-[#1a2e6e] rounded-full border-4 border-white shadow-sm" />
                    <h3 className="font-black uppercase text-[#1a2e6e] text-lg md:text-xl">Stage 2: Flying Training (12 Weeks / 40-50 Hours)</h3>
                    <p className="text-xs md:text-sm text-gray-500 mt-2 font-medium leading-relaxed italic">
                      Training in US, Spain, Australia, Philippines & South Africa.
                    </p>
                 </div>
              </div>
            </div>

            {/* H2: Why Choose Aerius Pilot Academy? */}
            <div className="space-y-8">
               <h2 className="text-2xl md:text-3xl font-black uppercase italic tracking-tighter">
                 Why Choose Aerius Pilot Academy?
               </h2>
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                   { title: "Personal Use", desc: "Earn the basic pilot LICENCE certification (FAA/ICAO PPL).", icon: <Award className="text-[#e21d1d]" /> },
                   { title: "Fun & Leisure", desc: "PPL holder can fly solo for fun and leisure.", icon: <PlaneTakeoff className="text-[#e21d1d]" /> },
                   { title: "Short-Term", desc: "Requires 40-50 hours of flying experience.", icon: <Clock className="text-[#e21d1d]" /> },
                   { title: "Advanced Path", desc: "Opportunity to advance to CPL and ATPL programs.", icon: <Navigation className="text-[#e21d1d]" /> }
                 ].map((feature, i) => (
                   <div key={i} className="p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all">
                     <div className="mb-4">{feature.icon}</div>
                     <h3 className="font-black text-sm uppercase mb-2">{feature.title}</h3>
                     <p className="text-xs text-gray-500 leading-relaxed font-medium">{feature.desc}</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className="lg:col-span-4 mt-10 lg:mt-0">
            <div className="lg:sticky lg:top-10 bg-white p-6 md:p-8 rounded-[2rem] shadow-2xl border-t-8 border-[#e21d1d]">
              <h3 className="text-xl md:text-2xl font-black uppercase mb-6 italic tracking-tighter">Enquire Now</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Name" 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email" 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number" 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Message" 
                  rows="4" 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e] resize-none"
                ></textarea>
                <button type="submit" className="w-full bg-[#1a2e6e] text-white font-black py-4 rounded-xl uppercase tracking-widest hover:bg-[#e21d1d] transition-colors flex items-center justify-center gap-3 text-sm">
                  Submit <Send size={18} />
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
            Frequently Asked Questions About PPL
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-xl overflow-hidden bg-gray-50 shadow-sm">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-5 md:p-6 text-left"
                >
                  <span className={`font-black uppercase text-xs md:text-sm tracking-tight ${openFaq === i ? 'text-[#e21d1d]' : 'text-[#1a2e6e]'}`}>{faq.q}</span>
                  <ChevronDown size={18} className={`transform transition-transform ${openFaq === i ? 'rotate-180 text-[#e21d1d]' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="p-5 md:p-6 pt-0 text-gray-600 leading-relaxed font-medium text-xs md:text-[15px] border-t border-white">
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

export default PrivatePilotLICENCE;
