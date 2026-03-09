/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ArrowRight,
  Youtube,
  MessageSquare
} from 'lucide-react';
import { motion } from 'motion/react';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        <div className="flex items-center">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Iftiin Marketing Solutions
          </span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Hoyga</a>
          <a href="#services" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Adeegyada</a>
          <a href="#about" className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">Naga Mid Ah</a>
          <a href="#contact" className="bg-indigo-600 text-white px-5 py-2 rounded-full hover:bg-indigo-700 transition-all shadow-md shadow-indigo-200">
            Nala Soo Xiriir
          </a>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden relative">
    {/* Decorative background elements */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-50 rounded-full blur-[120px] opacity-60 animate-pulse delay-700"></div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-sm font-bold mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            #1 Suuq-geynta Digital-ka Soomaaliya
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-tight mb-6">
            Ku Horumari Ganacsigaaga <span className="text-indigo-600 italic font-serif">Iftiin Marketing Solutions</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
            Website-ka suuq-geynta ee Muscab Hasan Cali, oo bixiya adeegyo tayo leh oo lagu kalsoonaan karo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex items-center justify-center px-8 py-4 bg-indigo-600 text-white rounded-xl font-semibold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 group">
              Bilow Hadda
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#services" className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold text-lg hover:bg-slate-50 transition-all">
              Baro Adeegyada
            </a>
          </div>
          <div className="mt-10 flex items-center gap-4 text-slate-500">
            <p className="text-sm font-medium">In ka badan 500+ ganacsi ayaa nagu kalsoon</p>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 lg:mt-0 relative"
        >
          <div className="absolute -top-10 -left-10 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-violet-100 rounded-full blur-3xl opacity-50 -z-10"></div>
          
          {/* Floating Card 1 */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Iibka</p>
                <p className="text-lg font-bold text-slate-900">+145%</p>
              </div>
            </div>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 z-20 hidden md:block"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center text-indigo-600">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Macaamiisha</p>
                <p className="text-lg font-bold text-slate-900">12.5k</p>
              </div>
            </div>
          </motion.div>

          <img 
            src="https://picsum.photos/seed/marketing/800/600" 
            alt="Marketing Strategy" 
            className="rounded-3xl shadow-2xl border border-white/20 relative z-10"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="py-12 bg-indigo-600">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
        <div>
          <p className="text-4xl font-bold mb-2">500+</p>
          <p className="text-indigo-100 font-medium">Macaamiil</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">1.2k</p>
          <p className="text-indigo-100 font-medium">Mashaariic</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">5+</p>
          <p className="text-indigo-100 font-medium">Sano Khibrad</p>
        </div>
        <div>
          <p className="text-4xl font-bold mb-2">98%</p>
          <p className="text-indigo-100 font-medium">Ku Qanacsanaan</p>
        </div>
      </div>
    </div>
  </section>
);

const Services = () => {
  const services = [
    {
      title: "Suuq-geynta Baraha Bulshada",
      description: "Waxaan maamulnaa boggagaaga Facebook, Instagram, iyo TikTok si aan u soo jiidano macaamiil cusub.",
      icon: <Users className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Xayeysiiska Digital-ka",
      description: "Xayeysiisyo lala beegsanayo dadka saxda ah si loo kordhiyo iibka iyo wacyigelinta ganacsigaaga.",
      icon: <Target className="w-8 h-8 text-indigo-600" />
    },
    {
      title: "Istaraatiijiyadda Ganacsiga",
      description: "Waxaan kuu dhiseynaa qorshe suuq-geyn oo dhammaystiran oo ku habboon hadafyadaada fog.",
      icon: <TrendingUp className="w-8 h-8 text-indigo-600" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Adeegyadayada</h2>
          <p className="text-4xl font-bold text-slate-900">Maxaan kuu qaban karnaa?</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all"
            >
              <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <section id="about" className="py-24 bg-slate-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Maamulaha Website-ka</h2>
        <h3 className="text-4xl font-bold text-slate-900 mb-6">Muscab Hasan Cali</h3>
        <p className="text-lg text-slate-600 mb-8 leading-relaxed">
          Waxaan ahay khabiir ku takhasusay suuq-geynta digital-ka iyo horumarinta ganacsiyada. Hadafkaygu waa inaan ganacsatada Soomaaliyeed ka caawiyo sidii ay u isticmaali lahaayeen farsamooyinka ugu dambeeya ee suuq-geynta si ay u guuleystaan.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 text-left max-w-2xl mx-auto">
          {[
            "Kalsooni iyo Daacadnimo",
            "Natiijooyin la arki karo",
            "Taageero joogto ah",
            "Hal-abuur casri ah"
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 text-slate-700 font-medium bg-white p-4 rounded-xl shadow-sm border border-slate-100">
              <CheckCircle2 className="w-6 h-6 text-emerald-500" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => {
  const testimonials = [
    {
      name: "Ahmed Maxamed",
      role: "Ganacsade",
      content: "Iftiin Marketing waxay naga caawiyeen inaan gaarno macaamiil badan oo cusub. Aad ayaan ugu qanacsanahay adeegooda.",
      image: "https://picsum.photos/seed/client1/100/100"
    },
    {
      name: "Fartuun Cali",
      role: "Maamule",
      content: "Xirfadda iyo aqoonta ay u leeyihiin suuq-geynta digital-ka waa mid heersare ah. Ganacsigeena aad ayuu u kordhay.",
      image: "https://picsum.photos/seed/client2/100/100"
    },
    {
      name: "Cabdi Xasan",
      role: "Aas-aase",
      content: "Kalsooni iyo daacadnimo ayaa u dheer shaqadooda. Waxaan kula talinayaa qof kasta oo raba inuu ganacsigiisa horumariyo.",
      image: "https://picsum.photos/seed/client3/100/100"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Markhaatiyada</h2>
          <p className="text-4xl font-bold text-slate-900">Maxay Macaamiishu Nagu Leeyihiin?</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-slate-50 border border-slate-100 relative"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic leading-relaxed">
                "{testimonial.content}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => (
  <section id="contact" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-indigo-600 rounded-[3rem] p-8 md:p-16 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ma u baahan tahay inaad nala hadasho?</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-md">
              Haddii aad qabto su'aal ama aad rabto inaad bilowdo mashruuc cusub, fadlan nala soo xiriir hadda.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-indigo-200">Lambarka Taleefanka</p>
                  <p className="text-xl font-bold">611532305</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-indigo-200">Email-ka</p>
                  <p className="text-xl font-bold">muscaba107@gmail.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-indigo-200">Goobta</p>
                  <p className="text-xl font-bold">Muqdisho, Soomaaliya</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-8 text-slate-900 shadow-2xl">
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-semibold mb-2">Magacaaga</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition-all" placeholder="Geli magacaaga" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email-kaaga</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition-all" placeholder="Geli email-kaaga" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Farriintaada</label>
                <textarea className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-600 outline-none transition-all h-32" placeholder="Sidee kuu caawin karnaa?"></textarea>
              </div>
              <button className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                Dir Farriinta
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const SnapchatIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M12 2.75c-3.17 0-5.75 2.58-5.75 5.75 0 1.15.34 2.22.92 3.12-.1.08-.17.18-.17.31 0 .21.17.38.38.38h.38c.21 0 .38-.17.38-.38 0-.13-.07-.23-.17-.31.58-.9 1.08-1.97 1.08-3.12 0-3.17 2.58-5.75 5.75-5.75s5.75 2.58 5.75 5.75c0 1.15-.5 2.22-1.08 3.12.1.08.17.18.17.31 0 .21-.17.38-.38.38h-.38c-.21 0-.38-.17-.38-.38 0-.13.07-.23.17-.31-.58-.9-.92-1.97-.92-3.12 0-3.17-2.58-5.75-5.75-5.75z" />
  </svg>
);

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1z" />
  </svg>
);

const Footer = () => (
  <footer className="bg-slate-900 text-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-6 inline-block">
            Iftiin Marketing Solutions
          </span>
          <p className="text-slate-400 max-w-sm mb-6">
            Waxaan nahay wehelkaaga koowaad ee guusha ganacsiga. Waxaan bixinaa adeegyo suuq-geyn oo tayo sare leh.
          </p>
          <div className="flex gap-4">
            <a href="https://www.snapchat.com/add/muscab_design?share_id=4iYnrbZuEvM&locale=en-US" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#FFFC00] hover:text-black transition-all" title="Snapchat">
              <SnapchatIcon />
            </a>
            <a href="https://www.tiktok.com/@e.n.z.o_.e.d.i.t?_r=1&_t=ZS-94WyvCNjJbB" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-black hover:text-white transition-all" title="TikTok">
              <TikTokIcon />
            </a>
            <a href="https://youtube.com/@honestman-p8v?si=5tJlyRivoU84_UNk" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-[#FF0000] transition-all" title="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6">Xiriir Degdeg ah</h4>
          <ul className="space-y-4 text-slate-400">
            <li><a href="#home" className="hover:text-white transition-colors">Hoyga</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Adeegyada</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">Naga Mid Ah</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Xiriirka</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Adeegyada</h4>
          <ul className="space-y-4 text-slate-400">
            <li>Social Media</li>
            <li>SEO Optimization</li>
            <li>Content Creation</li>
            <li>Brand Strategy</li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Iftiin Marketing Solutions. All rights reserved. Maamulaha: Muscab Hasan Cali</p>
      </div>
    </div>
  </footer>
);

const Process = () => {
  const steps = [
    {
      number: "01",
      title: "Falanqayn",
      description: "Waxaan falanqeynaa ganacsigaaga iyo tartamayaashaada si aan u ogaano fursadaha jira."
    },
    {
      number: "02",
      title: "Qorshayn",
      description: "Waxaan kuu dhiseynaa qorshe suuq-geyn oo gaar ah kaas oo ku habboon hadafyadaada."
    },
    {
      number: "03",
      title: "Fulinta",
      description: "Waxaan bilownaa ololaha suuq-geynta anagoo isticmaaleyna farsamooyinka ugu dambeeya."
    },
    {
      number: "04",
      title: "Natiijo",
      description: "Waxaan la soconaa natiijooyinka anagoo kuu soo gudbineyna warbixino dhammaystiran."
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#4f46e5_1px,transparent_1px)] [background-size:40px_40px]"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-indigo-400 font-semibold tracking-wide uppercase text-sm mb-2">Habka Shaqada</h2>
          <p className="text-4xl font-bold">Sideen u shaqeynaa?</p>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <div className="text-6xl font-black text-white/5 absolute -top-10 -left-4 group-hover:text-indigo-500/10 transition-colors">
                {step.number}
              </div>
              <div className="relative">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-sm">
                    {index + 1}
                  </span>
                  {step.title}
                </h3>
                <p className="text-slate-400 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQ = () => {
  const faqs = [
    {
      q: "Intee in le'eg ayay qaadataa in natiijo la arko?",
      a: "Natiijooyinka horudhaca ah waxaa badanaa la arkaa 2-4 toddobaad gudahood, laakiin natiijooyinka waara waxay qaataan 3-6 bilood."
    },
    {
      q: "Ma maamushaan dhammaan baraha bulshada?",
      a: "Haa, waxaan maamulnaa Facebook, Instagram, TikTok, YouTube, iyo LinkedIn."
    },
    {
      q: "Ma bixisaan tababaro suuq-geyn ah?",
      a: "Haa, waxaan bixinaa tababaro gaar ah oo loogu talagalay ganacsatada iyo kooxaha suuq-geynta."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Su'aalaha Badanaa La Isweydiiyo</h2>
          <p className="text-4xl font-bold text-slate-900">Ma qabtaa su'aalo?</p>
        </div>
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-3">{faq.q}</h4>
              <p className="text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const projects = [
    {
      title: "Ololaha Ramadaanka",
      category: "Social Media",
      image: "https://picsum.photos/seed/project1/600/400"
    },
    {
      title: "Dhisidda Brand-ka",
      category: "Branding",
      image: "https://picsum.photos/seed/project2/600/400"
    },
    {
      title: "Xayeysiiska Facebook",
      category: "Ads",
      image: "https://picsum.photos/seed/project3/600/400"
    },
    {
      title: "Maamulka TikTok",
      category: "Content",
      image: "https://picsum.photos/seed/project4/600/400"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-indigo-600 font-semibold tracking-wide uppercase text-sm mb-2">Mashaariicdii U Dambeeyey</h2>
            <p className="text-4xl font-bold text-slate-900">Shaqooyinkii aan qabanay</p>
          </div>
          <a href="#" className="text-indigo-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            Arag Dhammaan <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-lg"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                <p className="text-sm font-medium text-indigo-300 mb-1">{project.category}</p>
                <h4 className="text-xl font-bold">{project.title}</h4>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Newsletter = () => (
  <section className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-slate-900 rounded-[3rem] p-8 md:p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,#4f46e5_0%,transparent_50%)] opacity-20"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Ku Biir Liiska Iimaylka</h2>
          <p className="text-slate-400 text-lg mb-10">
            Hel talooyin suuq-geyn oo bilaash ah iyo wararkii ugu dambeeyey ee ganacsiga toddobaad walba.
          </p>
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Email-kaaga geli" 
              className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-slate-500 outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
            />
            <button className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-500/20 whitespace-nowrap">
              Is qor hadda
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <Portfolio />
      <Process />
      <About />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Contact />
      <Footer />
      
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/252611532305" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-emerald-600 transition-all z-50 animate-bounce"
      >
        <MessageSquare className="w-8 h-8" />
      </a>
    </div>
  );
}
