const HeroImage = "./assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

// ===== Profile Data =====
export const profileData = {
  name: "Ihsan Lana",
  title: "Full Stack Developer",
  bio: "Seorang developer yang suka membuat aplikasi web ringan dengan tampilan modern dan performa tinggi.",
  email: "ihsanlana864@gmail.com",
  github: "https://github.com/ihsanlanavalenza",
  portfolio: "https://datascienceportfol.io/ihsanlana864", //nanti ganti jadi link portfolio asli//
  linkedin: "https://www.linkedin.com/in/ihsanlanavalenza/",
  location: "Indonesia"
};

// ===== Pengalaman Profesional =====
export const experiences = [
  {
    id: 1,
    company: "RSU Sindang Barang",
    position: "Backend Developer",
    description: "Hospital CMS (Laravel & Vue)",
    period: "2023 - Present",
    technologies: ["Laravel", "Vue.js", "MySQL"],
    type: "Freelance"
  },
  {
    id: 2,
    company: "Digicode Connection",
    position: "Full Stack Developer",
    description: "CMS & Chatbot Integration (Spreadsheet Integrated)",
    period: "2023",
    technologies: ["Node.js", "React", "MongoDB"],
    type: "Freelance"
  },
  {
    id: 3,
    company: "Kost Bu Malabar",
    position: "Full Stack Developer",
    description: "Room Booking Website",
    period: "2023",
    technologies: ["React", "Express", "MongoDB"],
    type: "Freelance"
  },
  {
    id: 4,
    company: "Smartfarm",
    position: "Full Stack Developer",
    description: "Livestock & Product Marketplace",
    period: "2023",
    technologies: ["React", "Laravel", "MySQL"],
    type: "Freelance"
  },
  {
    id: 5,
    company: "SMAN 1 Ranca Bungur",
    position: "Web Developer",
    description: "School Website",
    period: "2023",
    technologies: ["HTML", "CSS", "JavaScript"],
    type: "Freelance"
  },
  {
    id: 6,
    company: "PSB IPB",
    position: "Frontend Developer",
    description: "Rebranding Website",
    period: "2023",
    technologies: ["React", "Tailwind CSS"],
    type: "Freelance"
  },
  {
    id: 7,
    company: "Toko Susu Bahagia",
    position: "Full Stack Developer",
    description: "E-Commerce & Inventory System",
    period: "2023",
    technologies: ["PHP", "MySQL", "Bootstrap"],
    type: "Freelance"
  },
  {
    id: 8,
    company: "PT Tanah Muda Jaya",
    position: "Backend Developer",
    description: "Archive System",
    period: "2023",
    technologies: ["Laravel", "MySQL"],
    type: "Freelance"
  }
];

// ===== Pendidikan =====
export const education = [
  {
    id: 1,
    institution: "IPB University",
    degree: "Bachelor of Science",
    field: "Computer Science",
    period: "2022 - Present",
    status: "Ongoing"
  }
];

// ===== Skill & Tech Stack =====
export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: "Advanced" },
      { name: "Vue.js", level: "Intermediate" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "JavaScript", level: "Advanced" },
      { name: "HTML/CSS", level: "Advanced" }
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Laravel", level: "Advanced" },
      { name: "Node.js", level: "Intermediate" },
      { name: "Express", level: "Intermediate" },
      { name: "PHP", level: "Advanced" },
      { name: "Python", level: "Beginner" }
    ]
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", level: "Advanced" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "PostgreSQL", level: "Intermediate" }
    ]
  },
  {
    category: "Tools & Others",
    items: [
      { name: "Git", level: "Advanced" },
      { name: "Docker", level: "Beginner" },
      { name: "Linux/Ubuntu", level: "Intermediate" },
      { name: "Firebase", level: "Intermediate" },
      { name: "REST API", level: "Advanced" }
    ]
  }
];

// ===== About Me =====
export const aboutMe = {
  summary: "Full Stack Developer dengan passion pada web development. Memiliki pengalaman dalam membangun aplikasi web dari frontend hingga backend dengan teknologi modern seperti React, Laravel, dan Node.js. Selalu belajar dan mengikuti perkembangan teknologi terbaru.",
  highlights: [
    "8+ Freelance Projects Completed",
    "Experienced dengan Full Stack Development",
    "Problem Solver & Quick Learner",
    "Fokus pada Clean Code & Best Practices",
    "Berpengalaman dengan Agile Development"
  ]
};

import Tools1 from "/assets/tools/Nuxt.png";
import Tools2 from "/assets/tools/reactjs.png";
import Tools3 from "/assets/tools/nextjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/js.png";
import Tools7 from "/assets/tools/nodejs.png";
import Tools8 from "/assets/tools/github.png";
import Tools9 from "/assets/tools/ai.png";
import Tools10 from "/assets/tools/canva.png";
import Tools11 from "/assets/tools/figma.png";
import Tools12 from "/assets/tools/kotlin.png";
import Tools13 from "/assets/tools/firebase.png";
import Tools14 from "/assets/tools/html.png";
import Tools15 from "/assets/tools/css.png";
import Tools16 from "/assets/tools/ts.png";
import Tools17 from "/assets/tools/php.png";
import Tools18 from "/assets/tools/vite.png";
import Tools19 from "/assets/tools/mysql.png";


export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Nuxt 4",
    ket: "Framework",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "React JS",
    ket: "Framework",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "Next JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Javascript",
    ket: "Language",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "Github",
    ket: "Repository",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Adobe Illustrator",
    ket: "Design App",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Canva",
    ket: "Design App",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Figma",
    ket: "Design App",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Kotlin",
    ket: "Language",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "Firebase",
    ket: "Framework",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "HTML",
    ket: "Language",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "CSS",
    ket: "Language",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "TypeScript",
    ket: "Language",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "PHP",
    ket: "Language",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "Vite",
    ket: "Framework",
    dad: "1800",
  },
  {
    id: 19,
    gambar: Tools19,
    nama: "MySql",
    ket: "Framework",
    dad: "1900",
  },
];

import Proyek1 from "/assets/proyek/aircraft-tracker.png";
import Proyek2 from "/assets/proyek/proyek2.jpg";
import Proyek3 from "/assets/proyek/proyek3.jpg";
import Proyek4 from "/assets/proyek/proyek4.jpg";
import Proyek5 from "/assets/proyek/proyek5.jpg";
import Proyek6 from "/assets/proyek/proyek6.jpg";

export const listProyek = [
  {
    id: 1,
    image: Proyek1,
    title: "AIS Detection App",
    subtitle: "A mobile application powered by Artificial Intelligence...",
    fullDescription:"A mobile application powered by Artificial Intelligence and Machine Learning, developed to assist in the early detection of Adolescent Idiopathic Scoliosis (AIS). By analyzing patient data and patterns, the app provides predictions that can help doctors and patients take preventive measures. This project demonstrates the role of AI in modern healthcare by improving accuracy, accessibility, and efficiency in medical diagnosis.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/rissss21",
    dad: "100",
  },
  {
    id: 2,
    image: Proyek2,
    title: "IoT Air Quality Monitoring",
    subtitle: "A smart IoT system designed to measure and analyze air quality...",
    fullDescription:"A smart IoT system designed to measure and analyze air quality using sensors connected to a mobile application. The app provides real-time updates on air quality levels, empowering users to make healthier lifestyle decisions based on environmental conditions. This project showcases the potential of IoT in addressing environmental and public health issues.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/rissss21",
    dad: "200",
  },
  {
    id: 3,
    image: Proyek3,
    title: "IoT Heartbeat Monitoring System",
    subtitle: "An IoT-based healthcare project developed to measure and monitor...",
    fullDescription:"An IoT-based healthcare project developed to measure and monitor heart rate in real-time. The system connects sensors to a local web server, enabling users and healthcare providers to track data directly from a web interface. This project highlights the integration of hardware and software to create efficient medical solutions that can be applied in local clinics or personal health monitoring.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/rissss21",
    dad: "300",
  },
  {
    id: 4,
    image: Proyek4,
    title: "Personal Web Portfolio",
    subtitle: "An interactive web portfolio showcasing my professional journey...",
    fullDescription:"An interactive web portfolio showcasing my professional journey, skills, and projects. Designed with a clean yet modern aesthetic, the portfolio highlights my technical expertise in web development, software engineering, and IoT. The site also serves as a central hub for potential employers and collaborators to explore my works, reflecting both my creativity and technical precision.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/rissss21",
    dad: "400",
  },
    {
    id: 5,
    image: Proyek5,
    title: "Color Blindness Detection App",
    subtitle: "A cross-platform application available on both mobile and desktop...",
    fullDescription:"A cross-platform application available on both mobile and desktop, created to help identify different types of color blindness through color recognition tests. The app provides users with instant results, making it useful for educational, medical, and self-assessment purposes. Its intuitive design and accessibility aim to support individuals in understanding and managing color vision deficiencies.",
    borderColor: "#3B82F6",
    gradient: "linear-gradient(145deg, #3B82F6, #000)",
    url: "https://github.com/rissss21",
    dad: "500",
  },
  {
    id: 6,
    image: Proyek6,
    title: "Coffee Shop Website",
    subtitle: "A fully functional website designed for a coffee shop, enabling...",
    fullDescription:"A fully functional website designed for a coffee shop, enabling customers to explore the menu, learn about the shop’s story, and place orders online. The project focused on creating an attractive and modern interface, integrating responsive design for mobile and desktop, and ensuring smooth navigation for users. This website not only improved customer experience but also supported the coffee shop’s digital presence and business growth.",
    borderColor: "#10B981",
    gradient: "linear-gradient(180deg, #10B981, #000)",
    url: "https://github.com/rissss21",
    dad: "600",
  },
];
