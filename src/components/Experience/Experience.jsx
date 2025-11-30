import { experiences } from '../../data';
import { useEffect } from 'react';
import AOS from 'aos';

export default function Experience() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section id="experience" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          data-aos="fade-up"
        >
          Pengalaman Profesional
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((exp, idx) => (
            <div 
              key={exp.id}
              className="bg-linear-to-br from-zinc-800 to-zinc-900 p-6 rounded-lg border border-zinc-700 hover:border-blue-500 transition-all duration-300"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-blue-400">{exp.position}</h3>
                  <p className="text-zinc-400">{exp.company}</p>
                </div>
                <span className="text-xs bg-blue-500 text-white px-3 py-1 rounded-full whitespace-nowrap ml-2">
                  {exp.type}
                </span>
              </div>
              
              <p className="text-zinc-300 mb-4">{exp.description}</p>
              <p className="text-sm text-zinc-500 mb-4">{exp.period}</p>
              
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech, i) => (
                  <span 
                    key={i}
                    className="text-xs bg-zinc-700 text-blue-300 px-2 py-1 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
