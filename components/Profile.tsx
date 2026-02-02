// components/Profile.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Briefcase, GraduationCap, CheckCircle } from 'lucide-react';

import Img from './Img';
import SectionWatermark from './SectionWatermark';

import { CHEF_INFO, IMAGES } from '../constants';
import type { ChefInfo } from '../types';

interface ProfileProps {
  chef?: ChefInfo;
}

const Profile: React.FC<ProfileProps> = ({ chef = CHEF_INFO }) => {
  return (
    <section id="profile" className="relative py-32 bg-white overflow-hidden">
      <SectionWatermark
        imageUrl={IMAGES.watermarkStory}
        overlayClass="cream-overlay"
      />

      <div className="container mx-auto px-6 content-layer">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Image Column */}
          <div className="w-full lg:w-5/12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-[40px_40px_0px_rgba(11,11,46,1)] border-8 border-white">
                <Img
                  src={IMAGES.profileMain}
                  alt="Chef Noah Logo portrait"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-10 -left-10 bg-[#0B0B2E] p-10 rounded-2xl shadow-2xl text-white max-w-[320px] border border-[#C9A961]/20">
                <Quote className="w-10 h-10 text-[#C9A961] mb-4" aria-hidden />
                <p className="font-serif italic text-xl leading-relaxed">
                  "Every dish is a blend of mastery and aesthetic vision."
                </p>
                <p className="mt-6 text-[#C9A961] text-sm font-bold uppercase tracking-widest">
                  — {chef.name}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Content Column */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-[#C9A961] font-bold tracking-[0.4em] uppercase text-xs mb-4 block">
                Professional Profile
              </span>

              <h2 className="text-6xl text-[#0B0B2E] font-bold mb-8 leading-none tracking-tighter uppercase">
                Chef {chef.name}
              </h2>

              <p className="text-[#0B0B2E] text-2xl leading-relaxed font-medium mb-10 border-l-4 border-[#C9A961] pl-6 bg-white/50 py-4">
                {chef.objective}
              </p>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Experience + Education */}
                <div className="space-y-10">
                  <div className="flex gap-6">
                    <div className="bg-[#0B0B2E] p-4 rounded-xl h-fit text-white shadow-xl">
                      <Briefcase className="w-6 h-6" aria-hidden />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold uppercase mb-4">
                        Experience
                      </h4>
                      {chef.experience.map((exp, idx) => (
                        <div key={idx} className="mb-6 last:mb-0">
                          <p className="font-bold text-lg">{exp.title}</p>
                          <p className="text-sm font-bold text-[#C9A961] uppercase">
                            {exp.organization}
                          </p>
                          <p className="text-xs uppercase italic opacity-60 mb-2">
                            {exp.period}
                          </p>
                          <p className="text-sm opacity-80">
                            {exp.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-6">
                    <div className="bg-[#0B0B2E] p-4 rounded-xl h-fit text-white shadow-xl">
                      <GraduationCap className="w-6 h-6" aria-hidden />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold uppercase mb-4">
                        Education
                      </h4>
                      <p className="font-bold">{chef.education.degree}</p>
                      <p className="text-sm font-bold text-[#C9A961] uppercase">
                        {chef.education.school}
                      </p>
                      <p className="text-xs uppercase italic opacity-60">
                        {chef.education.period}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                <div className="bg-[#0B0B2E] p-10 rounded-3xl shadow-2xl text-white border-b-8 border-[#C9A961]">
                  <h4 className="text-xl font-bold text-[#C9A961] mb-8 uppercase tracking-widest">
                    Compétences
                  </h4>
                  <ul className="space-y-5">
                    {chef.competencies.map((skill, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-4 text-sm font-bold uppercase tracking-wide"
                      >
                        <CheckCircle
                          className="w-5 h-5 text-[#C9A961]"
                          aria-hidden
                        />
                        <span className="opacity-90">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;
