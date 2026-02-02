import React from 'react';
import { MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import Img from './Img';
import { IMAGES, CHEF_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="relative py-32 bg-white">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-[4rem] shadow-[0_50px_100px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col lg:flex-row border border-[#0B0B2E]/5">
          <div className="w-full lg:w-1/2 p-16 lg:p-24 bg-[#0B0B2E] text-white relative overflow-hidden">
            {/* Secondary Watermark for Contact */}
            <Img
              src={IMAGES.watermarkHero}
              className="absolute inset-0 w-full h-full object-cover opacity-10 mix-blend-overlay"
              alt=""
              aria-hidden
            />

            <div className="relative z-10">
              <span className="text-[#C9A961] font-bold tracking-[0.5em] uppercase text-xs mb-8 block">
                Reach Out
              </span>
              <h2 className="text-6xl font-bold mb-16 leading-none uppercase tracking-tighter">
                Contact Chef Koffi
              </h2>

              <div className="space-y-12">
                <div className="flex items-center gap-10 group">
                  <div className="bg-white/10 p-6 rounded-2xl group-hover:bg-[#C9A961] transition-all">
                    <MapPin className="w-8 h-8 text-[#C9A961] group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#C9A961] mb-2">
                      Primary Location
                    </h4>
                    <p className="text-xl font-medium opacity-90">{CHEF_INFO.contact.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-10 group">
                  <div className="bg-white/10 p-6 rounded-2xl group-hover:bg-[#C9A961] transition-all">
                    <Phone className="w-8 h-8 text-[#C9A961] group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#C9A961] mb-2">
                      Reservation Line
                    </h4>
                    <p className="text-xl font-medium opacity-90">{CHEF_INFO.contact.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-10 group">
                  <div className="bg-white/10 p-6 rounded-2xl group-hover:bg-[#C9A961] transition-all">
                    <Mail className="w-8 h-8 text-[#C9A961] group-hover:text-white" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-bold tracking-[0.2em] text-[#C9A961] mb-2">
                      Direct Email
                    </h4>
                    <p className="text-xl font-medium opacity-90">{CHEF_INFO.contact.email}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2 p-16 lg:p-24 flex flex-col justify-center bg-white relative">
            <h3 className="text-4xl font-bold text-[#0B0B2E] mb-12 uppercase tracking-tighter">
              Project Initiatives
            </h3>
            <div className="grid gap-6">
              {CHEF_INFO.projects.map((proj, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-6 p-8 bg-[#F9F5F0] rounded-3xl hover:bg-[#0B0B2E] hover:text-white transition-all duration-300 cursor-default group border border-transparent hover:border-[#C9A961]"
                >
                  <ShieldCheck className="w-8 h-8 text-[#C9A961]" />
                  <span className="text-xl font-bold uppercase tracking-tight">{proj}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
