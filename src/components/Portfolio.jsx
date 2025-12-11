import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code, 
  Gamepad2, 
  Terminal, 
  Cpu, 
  Monitor,
  Smartphone,
  Server
} from 'lucide-react';

// --- Utility Component for Scroll Animations ---
const RevealOnScroll = ({ children, delay = 0, width = '100%' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div ref={ref} className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ width, transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mock Data for Projects
  const projects = [
    {
      id: 1,
      title: "OmniTask SaaS",
      category: "saas",
      description: "A collaborative project management tool tailored for remote software teams. Features real-time socket updates and Kanban boards.",
      tech: ["React", "Node.js", "Socket.io", "AWS"],
      image: "bg-gradient-to-br from-blue-900 to-slate-900",
      icon: <Monitor className="w-8 h-8 text-blue-400" />
    },
    {
      id: 2,
      title: "Nebula Drifter",
      category: "game",
      description: "A 2.5D space exploration shooter built in Unity. Implemented custom shader graphs for planetary atmospheres and boid algorithms for enemy swarms.",
      tech: ["Unity", "C#", "HLSL", "Blender"],
      image: "bg-gradient-to-br from-purple-900 to-slate-900",
      icon: <Gamepad2 className="w-8 h-8 text-purple-400" />
    },
    {
      id: 3,
      title: "FinTrack API",
      category: "saas",
      description: "Secure fintech dashboard providing real-time analytics on cryptocurrency portfolios. Includes OAuth2 integration and strict CSP headers.",
      tech: ["Vue.js", "Python/Django", "PostgreSQL", "Docker"],
      image: "bg-gradient-to-br from-emerald-900 to-slate-900",
      icon: <Server className="w-8 h-8 text-emerald-400" />
    },
    {
      id: 4,
      title: "Dungeon of Algorithms",
      category: "game",
      description: "Educational RPG where combat mechanics are based on sorting algorithms and binary trees. Built with Godot engine.",
      tech: ["Godot", "GDScript", "Pixel Art"],
      image: "bg-gradient-to-br from-red-900 to-slate-900",
      icon: <Gamepad2 className="w-8 h-8 text-red-400" />
    },
    {
      id: 5,
      title: "HealthStream",
      category: "saas",
      description: "HIPAA-compliant telemedicine platform allowing video consultations and encrypted chat between patients and providers.",
      tech: ["Next.js", "WebRTC", "Firebase", "Tailwind"],
      image: "bg-gradient-to-br from-cyan-900 to-slate-900",
      icon: <Smartphone className="w-8 h-8 text-cyan-400" />
    },
    {
      id: 6,
      title: "Voxel Tycoon",
      category: "game",
      description: "Isometric city-builder optimized for mobile. Wrote a custom C++ engine layer to handle 10,000+ active entities on screen.",
      tech: ["Unreal Engine", "C++", "Android"],
      image: "bg-gradient-to-br from-orange-900 to-slate-900",
      icon: <Cpu className="w-8 h-8 text-orange-400" />
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* Custom Styles for Keyframe Animations */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
          @keyframes float-delayed {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
            100% { transform: translateY(0px); }
          }
          @keyframes pulse-glow {
            0%, 100% { opacity: 0.5; transform: scale(1); }
            50% { opacity: 0.8; transform: scale(1.05); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-float-delayed { animation: float-delayed 7s ease-in-out infinite 2s; }
          .animate-pulse-slow { animation: pulse-glow 4s ease-in-out infinite; }
        `}
      </style>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg border-b border-slate-800 py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
          <div 
            onClick={scrollToTop}
            className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent hover:scale-105 transition-transform cursor-pointer"
          >
            Christian Orozco
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium">
            {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="relative group hover:text-indigo-400 transition-colors"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-indigo-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto relative z-10">
          <RevealOnScroll delay={100}>
            <div className="inline-flex items-center px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-medium mb-6 hover:bg-indigo-500/20 transition-colors cursor-default">
              <Terminal className="w-3 h-3 mr-2 animate-pulse" />
              Full Stack Engineer & Game Developer
            </div>
          </RevealOnScroll>
          
          <RevealOnScroll delay={300}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Building Logic for <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-300% animate-gradient">
                Business & Play
              </span>
            </h1>
          </RevealOnScroll>

          <RevealOnScroll delay={500}>
            <p className="text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
              I bridge the gap between robust SaaS architectures and immersive interactive experiences. 
              Whether scaling databases or optimizing frame rates, I code solutions that work.
            </p>
          </RevealOnScroll>
          
          <RevealOnScroll delay={700}>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/50 hover:-translate-y-1 active:scale-95"
              >
                View Work
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 border border-slate-700 hover:border-indigo-400 text-slate-300 hover:text-white rounded-lg font-medium transition-all hover:bg-slate-800"
              >
                Contact Me
              </button>
            </div>
          </RevealOnScroll>
        </div>
        
        {/* Animated Background Decoration */}
        <div className="absolute top-20 right-0 -z-10 opacity-30 animate-float">
          <div className="w-96 h-96 bg-purple-600/30 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute bottom-20 left-0 -z-10 opacity-20 animate-float-delayed">
          <div className="w-64 h-64 bg-indigo-600/30 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-slate-800/50 relative">
        <div className="max-w-6xl mx-auto px-6">
          <RevealOnScroll>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center">
                  <span className="w-8 h-1 bg-indigo-500 mr-4 rounded-full"></span>
                  About Me
                </h2>
                <div className="space-y-4 text-slate-300 leading-relaxed">
                  <p>
                    I am a multi-disciplinary Software Engineer with a passion for both systematic structure and creative chaos. My journey began with modding games, which spiraled into a love for systems architecture.
                  </p>
                  <p>
                    Today, I spend my days architecting scalable SaaS solutions for enterprise clients, and my nights optimizing render pipelines for indie games. I believe the discipline of enterprise software improves game code stability, and the performance constraints of game dev make web apps faster.
                  </p>
                </div>
                
                <div className="mt-8 flex gap-4">
                  {[
                    { icon: <Github size={20} />, href: "https://github.com/chrisorozco305/" },
                    { icon: <Linkedin size={20} />, href: "https://www.linkedin.com/in/christiandeangeloorozco/" },
                    { icon: <Mail size={20} />, href: "mailto:chrisorozco305@gmail.com" }
                  ].map((social, index) => (
                    <a 
                      key={index}
                      href={social.href} 
                      target={social.href.startsWith('http') ? "_blank" : undefined}
                      rel={social.href.startsWith('http') ? "noopener noreferrer" : undefined}
                      className="p-3 bg-slate-800 rounded-lg hover:bg-indigo-600 hover:text-white transition-all duration-300 border border-slate-700 hover:border-indigo-500 hover:-translate-y-1 shadow-md hover:shadow-lg"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative bg-slate-900 p-8 rounded-2xl border border-slate-700 shadow-2xl">
                  <div className="flex gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-3 font-mono text-sm text-slate-400">
                    <p><span className="text-purple-400">const</span> developer <span className="text-purple-400">=</span> <span className="text-yellow-300">{`{`}</span></p>
                    <p className="pl-4">name: <span className="text-green-400">"Christian Orozco"</span>,</p>
                    <p className="pl-4">skills: <span className="text-blue-400">["React", "Unity", "Node", "C#"]</span>,</p>
                    <p className="pl-4">coffeeLevel: <span className="text-orange-400">Infinity</span>,</p>
                    <p className="pl-4">currentFocus: <span className="text-green-400">"Building the future"</span></p>
                    <p><span className="text-yellow-300">{`}`}</span>;</p>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            
            {/* SaaS Skills */}
            <RevealOnScroll delay={200}>
              <div>
                <div className="flex items-center mb-8">
                  <div className="p-3 bg-blue-500/10 rounded-lg mr-4 text-blue-400">
                    <Code size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">SaaS Engineering</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {['JavaScript / TS', 'React & Next.js', 'Node.js', 'PostgreSQL', 'AWS / Docker', 'GraphQL'].map((skill, i) => (
                    <div 
                      key={skill} 
                      className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-300 hover:translate-x-1"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

            {/* Game Dev Skills */}
            <RevealOnScroll delay={400}>
              <div>
                <div className="flex items-center mb-8">
                  <div className="p-3 bg-purple-500/10 rounded-lg mr-4 text-purple-400">
                    <Gamepad2 size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Game Development</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {['Unity (C#)', 'Unreal (C++)', 'Godot', 'HLSL Shaders', 'Blender 3D', 'Networking'].map((skill, i) => (
                    <div 
                      key={skill} 
                      className="bg-slate-800/50 p-4 rounded-lg border border-slate-700/50 hover:border-purple-500/50 hover:bg-purple-500/10 transition-all duration-300 hover:translate-x-1"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-slate-800/30">
        <div className="max-w-6xl mx-auto px-6">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Selected Works</h2>
                <p className="text-slate-400">A collection of deployed applications and playable demos.</p>
              </div>
              
              {/* Filter Toggle */}
              <div className="mt-6 md:mt-0 flex p-1 bg-slate-800 rounded-lg border border-slate-700">
                {['all', 'saas', 'game'].map((tab) => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`
                      px-4 py-2 text-sm font-medium rounded-md transition-all duration-300 capitalize
                      ${activeTab === tab 
                        ? (tab === 'saas' ? 'bg-blue-600' : tab === 'game' ? 'bg-purple-600' : 'bg-indigo-600') + ' text-white shadow-lg transform scale-105' 
                        : 'text-slate-400 hover:text-white hover:bg-slate-700'}
                    `}
                  >
                    {tab === 'all' ? 'All' : tab}
                  </button>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <RevealOnScroll key={project.id} delay={index * 100}>
                <div className="group bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-slate-600 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10">
                  <div className={`h-48 ${project.image} relative flex items-center justify-center overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500"></div>
                    
                    {/* Icon container with bounce effect on hover */}
                    <div className="bg-slate-900/90 p-4 rounded-full backdrop-blur-sm border border-slate-700 shadow-xl z-10 group-hover:scale-110 transition-transform duration-500">
                      {project.icon}
                    </div>

                    {/* Animated overlay details could go here */}
                    <div className="absolute top-4 right-4 bg-slate-900/90 text-xs px-2 py-1 rounded border border-slate-700 uppercase tracking-wider font-semibold text-slate-300 z-10">
                      {project.category}
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors duration-300">{project.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map(t => (
                        <span key={t} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700 group-hover:border-slate-500 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                    <a href="#" className="inline-flex items-center text-sm font-medium text-indigo-400 hover:text-indigo-300 group-hover:translate-x-1 transition-transform">
                      View Project <ExternalLink size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact */}
      <section id="contact" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-900/20"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <RevealOnScroll>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to collaborate?</h2>
            <p className="text-xl text-slate-300 mb-10">
              Whether you need a scalable web architecture or a gameplay systems engineer, I'm always open to discussing new opportunities.
            </p>
            <a 
              href="mailto:chrisorozco305@gmail.com" 
              className="inline-flex items-center px-8 py-4 bg-white text-indigo-900 rounded-full font-bold hover:bg-indigo-50 hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/20"
            >
              <Mail className="mr-2" /> Send me a message
            </a>
          </RevealOnScroll>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-950 border-t border-slate-800 text-center text-slate-500 text-sm">
        <div className="flex justify-center gap-6 mb-4">
          <a href="https://github.com/chrisorozco305/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 hover:scale-110 transition-transform"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/christiandeangeloorozco/" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 hover:scale-110 transition-transform"><Linkedin size={18} /></a>
        </div>
        <p>&copy; {new Date().getFullYear()} Christian Orozco. Built with React & Tailwind.</p>
      </footer>
    </div>
  );
};

export default Portfolio;
