import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import ShinyText from '../ShinyText/ShinyText';
import VideoModal from '../VideoModal/VideoModal';
import './BigProject.css';

const BigProject = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  const projectData = {
    title: "3D Aircraft Tracker & Airspace Management System",
    tagline: "Real-time Monitoring & Intelligent Analytics Platform",
    description: "Sistem monitoring dan manajemen lalu lintas udara berbasis web yang menampilkan visualisasi 3D pesawat secara real-time dengan coverage 251 airspace di seluruh dunia.",
    videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID", // Ganti dengan URL video Anda
    highlights: [
      {
        icon: "carbon:airplane",
        title: "60-80+ Aircraft Tracking",
        description: "Real-time monitoring multiple aircraft simultaneously"
      },
      {
        icon: "heroicons:bolt",
        title: "<100ms Latency",
        description: "Ultra-fast WebSocket streaming for instant updates"
      },
      {
        icon: "heroicons:globe-alt",
        title: "251 Airspace Coverage",
        description: "Global airspace monitoring across multiple regions"
      },
      {
        icon: "carbon:warning-alt",
        title: "Geofencing Engine",
        description: "Advanced conflict detection & alert system"
      },
      {
        icon: "heroicons:chart-bar",
        title: "Intelligent Analytics",
        description: "Real-time data processing & visualization"
      },
      {
        icon: "heroicons:camera",
        title: "Snapshot Recording",
        description: "Historical data capture every 5 seconds"
      }
    ],
    features: [
      {
        category: "Live Visualization",
        items: [
          "Interactive 3D aircraft display with real-time updates",
          "Dynamic flight path tracking & trajectory prediction",
          "Multi-layer airspace visualization",
          "Customizable camera controls & viewing angles"
        ]
      },
      {
        category: "Intelligent Monitoring",
        items: [
          "Automatic conflict detection between aircraft",
          "Geofencing alerts for restricted zones",
          "Real-time distance & altitude calculations",
          "Multi-user concurrent access dashboard"
        ]
      },
      {
        category: "Data Management",
        items: [
          "5-second interval snapshot recording",
          "Historical playback capabilities",
          "MongoDB-powered data storage",
          "Export & reporting functionality"
        ]
      }
    ],
    techStack: [
      { name: "Nuxt 3", color: "#00DC82", icon: "logos:nuxt-icon" },
      { name: "TypeScript", color: "#3178C6", icon: "logos:typescript-icon" },
      { name: "Node.js", color: "#339933", icon: "logos:nodejs-icon" },
      { name: "MongoDB", color: "#47A248", icon: "logos:mongodb-icon" },
      { name: "WebSocket", color: "#339933", icon: "carbon:data-share" },
      { name: "Tailwind CSS", color: "#06B6D4", icon: "logos:tailwindcss-icon" }
    ],
    metrics: [
      { label: "Refresh Rate", value: "5s" },
      { label: "Max Aircraft", value: "80+" },
      { label: "Latency", value: "<100ms" },
      { label: "Airspace Coverage", value: "251" }
    ],
    image: "./assets/proyek/aircraft-tracker.png",
    github: "https://github.com/ihsanlanavalenza",
    demo: "#"
  };

  return (
    <div className="big-project mt-32 py-10" id="big-project">
      <div className="text-center mb-12">
        <div className="inline-block mb-4 px-4 py-2 bg-violet-500/10 rounded-full border border-violet-500/20">
          <span className="text-violet-400 font-semibold flex items-center gap-2">
            <Icon icon="heroicons:rocket-launch" className="w-5 h-5" />
            Featured Project
          </span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          <ShinyText text={projectData.title} disabled={false} speed={3} />
        </h1>
        <p className="text-xl text-violet-400 mb-4" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200" data-aos-once="true">
          {projectData.tagline}
        </p>
        <p className="text-base max-w-3xl mx-auto opacity-70" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="300" data-aos-once="true">
          {projectData.description}
        </p>
      </div>

      {/* Project Preview */}
      <div className="project-preview mb-16" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400" data-aos-once="true">
        <div className="relative overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-transparent">
          <img 
            src={projectData.image} 
            alt={projectData.title}
            className="w-full h-auto object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col sm:flex-row gap-4">
            <div className="relative group">
              <div className="px-6 py-3 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-md rounded-full border-2 border-amber-500/30 flex items-center gap-2">
                <Icon icon="heroicons:lock-closed" className="w-5 h-5 text-amber-400" />
                <span className="font-semibold text-amber-400">Commercial Project</span>
              </div>
              <div className="absolute bottom-full left-0 mb-2 hidden group-hover:block">
                <div className="bg-black/90 text-white text-sm px-4 py-2 rounded-lg whitespace-nowrap backdrop-blur-md border border-white/10">
                  Private repository - Commercial application
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsVideoOpen(true)}
              className="px-6 py-3 bg-violet-500 hover:bg-violet-600 rounded-full transition-all duration-300 font-semibold flex items-center gap-2 justify-center"
            >
              <Icon icon="heroicons:play-circle" className="w-6 h-6" />
              Preview Video
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal 
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoUrl={projectData.videoUrl}
        title={projectData.title}
      />

      {/* Highlights Grid */}
      <div className="highlights-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {projectData.highlights.map((highlight, index) => (
          <div 
            key={index}
            className="highlight-card p-6 rounded-xl border border-zinc-700 bg-zinc-900/60 backdrop-blur-md hover:border-violet-500/50 transition-all duration-300"
            data-aos="fade-up" 
            data-aos-duration="1000" 
            data-aos-delay={500 + (index * 100)} 
            data-aos-once="true"
          >
            <Icon icon={highlight.icon} className="text-5xl mb-3 text-violet-400" />
            <h3 className="text-xl font-bold mb-2">{highlight.title}</h3>
            <p className="text-sm text-zinc-400">{highlight.description}</p>
          </div>
        ))}
      </div>

      {/* Features Section */}
      <div className="features-section mb-16">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectData.features.map((feature, index) => (
            <div 
              key={index}
              className="feature-category"
              data-aos="fade-up" 
              data-aos-duration="1000" 
              data-aos-delay={200 + (index * 100)} 
              data-aos-once="true"
            >
              <h3 className="text-xl font-bold mb-4 text-violet-400">{feature.category}</h3>
              <ul className="space-y-3">
                {feature.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-violet-500 mt-1">✓</span>
                    <span className="text-sm text-zinc-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack */}
      <div className="tech-stack mb-16">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Technology Stack
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {projectData.techStack.map((tech, index) => (
            <div 
              key={index}
              className="tech-badge px-6 py-3 rounded-full border border-zinc-700 bg-zinc-900/60 backdrop-blur-md hover:scale-110 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300"
              style={{ borderColor: `${tech.color}40` }}
              data-aos="zoom-in" 
              data-aos-duration="1000" 
              data-aos-delay={300 + (index * 100)} 
              data-aos-once="true"
            >
              <span className="flex items-center gap-2">
                <Icon icon={tech.icon} className="w-6 h-6" />
                <span className="font-semibold" style={{ color: tech.color }}>{tech.name}</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="performance-metrics">
        <h2 className="text-3xl font-bold text-center mb-10" data-aos="fade-up" data-aos-duration="1000" data-aos-once="true">
          Performance Metrics
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {projectData.metrics.map((metric, index) => (
            <div 
              key={index}
              className="metric-card text-center p-8 rounded-xl border border-zinc-700 bg-zinc-900/60 backdrop-blur-md hover:border-violet-500/50 transition-all duration-300"
              data-aos="fade-up" 
              data-aos-duration="1000" 
              data-aos-delay={400 + (index * 100)} 
              data-aos-once="true"
            >
              <div className="text-4xl font-bold text-violet-400 mb-2">{metric.value}</div>
              <div className="text-sm text-zinc-400">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BigProject;
