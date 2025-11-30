import { skills } from '../../data';
import { useEffect } from 'react';
import AOS from 'aos';

export default function Skills() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section id="skills" className="py-20 px-4 md:px-8 bg-zinc-800/50">
      <div className="max-w-6xl mx-auto">
        <h2 
          className="text-4xl md:text-5xl font-bold mb-16 text-center"
          data-aos="fade-up"
        >
          Skill & Tech Stack
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, idx) => (
            <div 
              key={idx}
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <h3 className="text-xl font-bold text-blue-400 mb-4">
                {skillGroup.category}
              </h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill, i) => (
                  <li key={i} className="flex items-center justify-between">
                    <span className="text-zinc-300">{skill.name}</span>
                    <span className="text-xs text-blue-300 bg-blue-500/20 px-2 py-1 rounded">
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
