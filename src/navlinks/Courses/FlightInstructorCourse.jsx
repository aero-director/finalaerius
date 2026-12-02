import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Users, ChevronDown, CheckCircle, Send, Clock, ShieldCheck 
} from 'lucide-react';
import SeoHead from '../../components/SeoHead';

// --- ASSET IMPORTS ---
import instructorHeaderImg from '../../assets/FIC-INSIDE.jpg';
import ficImg1 from '../../assets/FIC-IMG.webp';
import ficImg2 from '../../assets/gallery4.webp';
import ficImg3 from '../../assets/new7.jpeg';

const flightInstructorSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Flight Instructor Training Course in Delhi",
  "description": "Flight instructor training focused on aviation knowledge, instructional techniques and practical flight instruction skills.",
  "url": "https://www.aeriuspilotacademy.com/flight-instructor/",
  "provider": {
    "@type": "EducationalOrganization",
    "name": "Aerius Pilot Academy",
    "url": "https://www.aeriuspilotacademy.com/"
  }
};

const FlightInstructorCourse = () => {
  const headerRef = useRef(null);
  const [openFaq, setOpenFaq] = useState(null);

  // --- FORM STATE ---
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    experience: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const recipient = "director@aeriuspilotacademy.com";
    const subject = encodeURIComponent(`Flight Instructor Course Inquiry - ${formData.name}`);
    
    const body = encodeURIComponent(
      `Dear Aerius Academy,\n\n` +
      `I am interested in the Flight Instructor Course.\n\n` +
      `--- INSTRUCTOR CANDIDATE DETAILS ---\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n` +
      `Flight Experience: ${formData.experience}\n\n` +
      `Please let me know the next steps for enrollment.`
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
      q: "What is a Flight Instructor Course?", 
      a: "A Flight Instructor Course trains pilots to teach others how to fly, enabling them to become certified Flight Instructors." 
    },
    { 
      q: "What are the prerequisites for enrolling in a Flight Instructor Course?", 
      a: "You must hold a Commercial Pilot Licence (CPL) and typically have a minimum number of flight hours, often around 250 hours." 
    },
    { 
      q: "How long does the Flight Instructor Course take?", 
      a: "The duration varies by program, but it generally takes a few weeks to a few months to complete." 
    },
    { 
      q: "What subjects are covered in the Flight Instructor Course?", 
      a: "Topics include teaching techniques, lesson planning, aviation regulations, and advanced flight maneuvers." 
    },
    { 
      q: "Do I need a specific medical certification to enroll?", 
      a: "Yes, you must hold a valid Class 1 Medical certificate for professional instructor rating issuance." 
    }
  ];

  return (
    <div className="bg-[#f8f9fa] font-sans text-[#1a2e6e] antialiased">
      <SeoHead
        title="Flight Instructor Training Course in Delhi | Aerius Pilot Academy"
        description="Explore the Flight Instructor Training Course in Delhi at Aerius Pilot Academy. Develop aviation knowledge, flight instruction skills and practical expertise to guide aspiring pilots."
        keywords="Flight Instructor Training Course in Delhi, Flight Instructor Course in Delhi, Flight Instructor Training, Flight Instructor Course, Flight Instructor Training in India, Pilot Instructor Course, Aviation Instructor Training"
        canonical="https://www.aeriuspilotacademy.com/Flight-Instructor-Training-Course-in-Delhi"
        robots="index, follow"
        ogTitle="Flight Instructor Training Course in Delhi | Aerius Pilot Academy"
        ogDescription="Explore the Flight Instructor Training Course in Delhi at Aerius Pilot Academy. Develop aviation knowledge and practical flight instruction skills."
        ogUrl="https://www.aeriuspilotacademy.com/flight-instructor/"
        twitterTitle="Flight Instructor Training Course in Delhi | Aerius Pilot Academy"
        twitterDescription="Explore flight instructor training in Delhi at Aerius Pilot Academy. Develop aviation knowledge and practical flight instruction skills."
        schema={flightInstructorSchema}
      />

      {/* --- PARALLAX HERO SECTION --- */}
      <section ref={headerRef} className="relative h-[70vh] flex items-center overflow-hidden bg-[#1a2e6e]">
        <motion.div className="absolute inset-0" style={{ y }}>
          <img
            src={instructorHeaderImg}
            alt="Flight Instructor Training Course in Delhi at Aerius Pilot Academy"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2e6e] via-[#1a2e6e]/65 to-transparent" />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-4">
               <div className="h-1 w-12 bg-[#e21d1d]" />
               <span className="text-white text-xs font-black uppercase tracking-[0.4em]">Leadership in Aviation</span>
            </div>
            <h1 className="text-white text-4xl sm:text-6xl md:text-7xl font-black uppercase italic leading-[0.9]">
              Flight Instructor Training <br />
              <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>Course in Delhi</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* --- MAIN CONTENT SECTION --- */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          
          {/* LEFT COLUMN: CONTENT */}
          <div className="lg:col-span-8 space-y-16">
            
            {/* H2: What Is a Flight Instructor Training Course? */}
            <div className="relative">
              <h2 className="text-3xl md:text-4xl font-black uppercase mb-8 tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2">
                What Is a Flight Instructor Training Course?
              </h2>
              <p className="text-xl leading-relaxed text-gray-700 font-medium mb-6">
                Are you ready to kickstart your career as a Flight Instructor? For many aviation enthusiasts, becoming a Flight Instructor is a dream come true, allowing them to turn their passion for flying into a rewarding career while enjoying the benefits of teaching. Additionally, instructors can accumulate flying hours and earn money as they work towards becoming international Commercial Pilots.
              </p>
            </div>

            {/* H2: Flight Instructor Training at Aerius Pilot Academy */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm space-y-6">
              <h2 className="text-3xl font-black uppercase tracking-tighter italic border-b-4 border-[#e21d1d] w-fit pb-2">
                Flight Instructor Training at Aerius Pilot Academy
              </h2>
              <p className="text-gray-600 leading-relaxed font-medium">
                At Aerius Pilot Academy in Delhi, aspiring aviation instructors build structured ground briefing techniques, instructional methodology, and right-seat command confidence mentored by senior naval and commercial captains.
              </p>
              <div className="grid sm:grid-cols-3 gap-4">
                <img
                  src={ficImg1}
                  alt="Flight instructor teaching student pilots"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
                <img
                  src={ficImg2}
                  alt="Practical flight instructor training in an aircraft"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
                <img
                  src={ficImg3}
                  alt="Aspiring aviation instructor during flight training"
                  className="w-full h-44 object-cover rounded-2xl border border-gray-100"
                />
              </div>
            </div>

            {/* H2: Eligibility for Flight Instructor Training */}
            <div className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-sm relative overflow-hidden">
                <h2 className="text-2xl md:text-3xl font-black uppercase mb-8 flex items-center gap-3">
                  <ShieldCheck className="text-[#e21d1d]" /> Eligibility for Flight Instructor Training
                </h2>
                <div className="grid md:grid-cols-1 gap-4 text-sm font-bold text-gray-600 uppercase tracking-tight">
                {[
                  "Applicant must be at least 18 years of age for issuance of Flight Instructor Rating",
                  "Applicant must hold a valid Commercial Pilot Licence (CPL) & Class 1 Medical",
                  "Should be able to read, write, understand and speak English"
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center p-4 bg-gray-50 rounded-2xl">
                    <CheckCircle size={20} className="text-[#1a2e6e] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* H2: What Will You Learn During the Course? & Practical Flight Instruction Training */}
            <div className="bg-[#1a2e6e] text-white p-10 rounded-[3rem] shadow-xl relative overflow-hidden space-y-8">
                <Users className="absolute -bottom-10 -right-10 text-white opacity-5" size={300} />
                <div>
                  <h2 className="text-3xl font-black uppercase mb-4 italic text-[#e21d1d]">
                    What Will You Learn During the Course?
                  </h2>
                  <p className="opacity-90 leading-relaxed font-medium">
                    Master lesson planning, pre-flight and post-flight student briefings, error analysis, instructional psychology, and aviation regulations required to mentor future commercial pilots safely.
                  </p>
                </div>

                <div>
                  <h2 className="text-2xl md:text-3xl font-black uppercase mb-4 italic text-white">
                    Practical Flight Instruction Training
                  </h2>
                  <p className="mb-6 opacity-90 leading-relaxed font-medium">
                   During your practical skill test, you will be evaluated on your ability to operate the aircraft from the right-hand seat and perform all maneuvers accurately and within established limits. You must also demonstrate your teaching skills both on the ground and in the air, ensuring safe aircraft operations throughout the student’s learning experience.
                  </p>
                  <div className="bg-white/10 p-6 rounded-2xl border border-white/20 backdrop-blur-sm">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="text-[#e21d1d]" />
                      <h4 className="font-black uppercase tracking-widest text-sm">Practical Training Requirement</h4>
                    </div>
                    <p className="text-sm font-medium">The practical training includes a minimum of 30 hours of flight instruction, divided into two stages.</p>
                  </div>
                </div>
            </div>

            {/* H3: Career Opportunities After Flight Instructor Training */}
            <div className="space-y-12">
              <h3 className="text-3xl font-black uppercase italic tracking-tighter">
                Career Opportunities After Flight Instructor Training
              </h3>
              <div className="space-y-10 border-l-2 border-gray-100 ml-4 pl-8 relative">
                  <div className="relative">
                     <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#e21d1d] rounded-full border-4 border-white shadow-sm" />
                     <h4 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 1: Ground Classes in India (2-3 months)</h4>
                     <div className="mt-4 grid md:grid-cols-2 gap-x-8 gap-y-3">
                        {[
                           "Police Verification", "Class 2 Medical from DGCA Approved Medical Examiner",
                          "Computer Number from DGCA Exam Portal \"Pariksha\"", "Profile Creation on Egca (e-Governance of Civil Aviation)",
                          "Class 1 Medical at IAF Medical Centre/ DGCA Approved Civil hospital", "VISA Formalities",
                          "DGCA written Exam in Air Navigation, Meteorology and Air Regulations"
                        ].map((item, i) => (
                          <div key={i} className="text-[12px] font-bold text-gray-500 flex items-center gap-2 uppercase">
                             <div className="w-1 h-1 bg-[#e21d1d] rounded-full" /> {item}
                          </div>
                        ))}
                     </div>
                  </div>

                  <div className="relative">
                     <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#1a2e6e] rounded-full border-4 border-white shadow-sm" />
                     <h4 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 2: Flying Training ABROAD (12-15 months)</h4>
                     <p className="text-sm text-gray-500 mt-3 font-medium leading-relaxed italic">
                       Flying training in US, SPAIN, AUSTRALIA, NEW ZEALAND, PHILIPPINES & SOUTH AFRICA. Issue of FOREIGN CPL, Radio Licence and ELP Certificate level 4.
                     </p>
                  </div>

                  <div className="relative">
                     <div className="absolute -left-[41px] top-0 w-5 h-5 bg-[#e21d1d] rounded-full border-4 border-white shadow-sm" />
                     <h4 className="font-black uppercase text-[#1a2e6e] text-xl">Stage 3: Flying Test and Licence Conversion (1-2 months)</h4>
                     <div className="mt-3 space-y-2 text-sm text-gray-500 font-medium">
                       <p>Flight Tests in India in DGCA Approved Flying Training Institute</p>
                       <p>Compilation of documents, paperwork and submission to DGCA</p>
                       <p className="font-black text-[#1a2e6e] uppercase tracking-widest pt-2 underline decoration-[#e21d1d]">Issue of Indian CPL &amp; Flight Instructor Career Progression</p>
                     </div>
                  </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className="lg:col-span-4">
            <div className="sticky top-10 bg-white p-8 rounded-[2.5rem] shadow-2xl border-t-8 border-[#e21d1d]">
              <h3 className="text-2xl font-black uppercase mb-6 italic tracking-tighter text-center">Join Our Faculty</h3>
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Full Name" 
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <input 
                  type="email" 
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Email Address" 
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Phone Number" 
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e]" 
                />
                <textarea 
                  name="experience"
                  required
                  value={formData.experience}
                  onChange={handleInputChange}
                  placeholder="Tell us about your flight experience..." 
                  rows="4" 
                  className="w-full p-4 bg-gray-50 rounded-2xl border-none focus:ring-2 focus:ring-[#1a2e6e] text-sm font-bold text-[#1a2e6e] resize-none"
                ></textarea>
                <button type="submit" className="w-full bg-[#1a2e6e] text-white font-black py-5 rounded-2xl uppercase tracking-widest hover:bg-[#e21d1d] transition-colors flex items-center justify-center gap-3">
                  Inquire Now <Send size={18} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 px-6 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-black uppercase text-center mb-16 italic tracking-tighter underline underline-offset-[12px] decoration-[#e21d1d] decoration-4">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
                <button 
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex justify-between items-center p-6 text-left transition-all"
                >
                  <span className={`font-black uppercase text-sm tracking-tight ${openFaq === i ? 'text-[#e21d1d]' : 'text-[#1a2e6e]'}`}>{faq.q}</span>
                  <ChevronDown size={20} className={`transform transition-transform ${openFaq === i ? 'rotate-180 text-[#e21d1d]' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: 'auto', opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                    >
                      <div className="p-6 pt-0 text-gray-600 leading-relaxed font-medium text-[15px] border-t border-white">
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

export default FlightInstructorCourse;
