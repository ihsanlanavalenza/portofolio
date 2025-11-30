import { aboutMe, profileData, education } from '../../data';
import { useEffect } from 'react';
import AOS from 'aos';

export default function About() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section id="about" className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold mb-8 text-center"
          data-aos="fade-up"
        >
          Tentang Saya
        </h2>
        
        <div 
          className="bg-linear-to-br from-zinc-800 to-zinc-900 p-8 rounded-lg border border-zinc-700"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <p className="text-lg text-zinc-300 leading-relaxed mb-8">
            {aboutMe.summary}
          </p>
          
          {/* Education */}
          <div className="mb-8 pb-8 border-b border-zinc-700">
            <h3 className="text-xl font-bold text-blue-400 mb-4">Pendidikan</h3>
            {education.map((edu) => (
              <div key={edu.id}>
                <h4 className="text-zinc-300 font-semibold">{edu.institution}</h4>
                <p className="text-zinc-400">{edu.degree} - {edu.field}</p>
                <p className="text-sm text-zinc-500">{edu.period} ({edu.status})</p>
              </div>
            ))}
          </div>
          
          {/* Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {aboutMe.highlights.map((highlight, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 shrink-0"></div>
                <p className="text-zinc-300">{highlight}</p>
              </div>
            ))}
          </div>
          
          {/* Contact Links */}
          <div className="flex flex-wrap gap-4 pt-6 border-t border-zinc-700">
            <a 
              href={`mailto:${profileData.email}`} 
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              📧 Email
            </a>
            <a 
              href={profileData.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              💻 GitHub
            </a>
            <a 
              href={profileData.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              🔗 LinkedIn
            </a>
            <a 
              href={profileData.portfolio} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              🌐 Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
