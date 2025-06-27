import React, { useEffect, useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  Globe, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Trophy, 
  Users,
  ExternalLink,
  Download,
  ChevronDown,
  Star,
  Sparkles,
  Zap,
  Rocket
} from 'lucide-react';

function App() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({});
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({
              ...prev,
              [entry.target.id]: true
            }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('[id]');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const technologies = [
    { name: 'C', color: 'from-blue-600 to-indigo-700' },
    { name: 'C++', color: 'from-purple-500 to-pink-600' },
    { name: 'Python', color: 'from-blue-400 to-yellow-500' },
    { name: 'Java', color: 'from-red-500 to-orange-600' },
    { name: 'JavaScript', color: 'from-yellow-400 to-orange-500' },
    { name: 'TypeScript', color: 'from-blue-500 to-blue-700' },
    { name: 'React.js', color: 'from-cyan-400 to-blue-600' },
    { name: 'Node.js', color: 'from-green-400 to-green-600' },
    { name: 'Express.js', color: 'from-gray-600 to-gray-800' },
    { name: 'Flask', color: 'from-gray-700 to-gray-900' },
    { name: 'MongoDB', color: 'from-green-500 to-green-700' },
    { name: 'MySQL', color: 'from-blue-600 to-indigo-700' },
    { name: 'Git', color: 'from-orange-500 to-red-600' }
  ];

  const projects = [
    {
      title: 'RAG Chatbot',
      description: 'Developed a real-time Retrieval-Augmented Generation (RAG) chatbot for college-related queries',
      tech: ['Python', 'Flask', 'LangChain', 'React'],
      award: 'Used by 500+ students',
      links: { 
        repo: 'https://github.com/Students-Union-PSGTech/Kriya_Bot', 
        demo: 'https://github.com/Students-Union-PSGTech/Kriya_Bot' 
      },
      gradient: 'from-purple-600 via-pink-600 to-red-500'
    },
    {
      title: 'The Real Eye: Deepfake Detection',
      description: 'Multi-modal deepfake detector using CNN, Wave2Vec, and BART. Real-time detection via upload or browser extension.',
      tech: ['Python', 'TensorFlow', 'React', 'Flask'],
      award: 'Ideathon Finalist (Team Lead)',
      links: { 
        repo: 'https://github.com/Surya0265/RealEyes', 
        demo: 'https://drive.google.com/file/d/198NL34Akxl9M9Z6RSeG2fJR-PozxVCgd/view?usp=sharing' 
      },
      gradient: 'from-green-500 via-teal-600 to-blue-600'
    },
    {
      title: 'College Management System',
      description: 'Built a portal for class bookings, library records, and lost-and-found posts.',
      tech: ['Node.js', 'MongoDB', 'Excel'],
      award: 'Winner – NexTech Hackathon 2023',
      links: { 
        repo: 'https://github.com/Surya0265/GitGud_1426_NexTech.git', 
        demo: 'https://drive.google.com/file/d/1e_AVKvEAxlphp0tgRr43BrpdtdPAkkIH/view?usp=sharing' 
      },
      gradient: 'from-blue-600 via-purple-600 to-pink-500'
    }
  ];

  const achievements = [
    {
      title: 'NexTech Hackathon 2023',
      position: 'Winner',
      description: 'Developed a College Management System that won first place at Kriya, PSG Tech\'s flagship inter-college tech fest',
      icon: Trophy,
      color: 'from-yellow-400 to-orange-500',
      link: 'https://drive.google.com/file/d/1e_AVKvEAxlphp0tgRr43BrpdtdPAkkIH/view?usp=sharing'
    },
    {
      title: 'HackSphere 2025',
      position: 'Winner (Team Lead)',
      description: 'Led a winning team at a 24-hour hackathon, building an intelligent health records and analysis platform',
      icon: Rocket,
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Ideathon Finalist',
      position: 'Finalist (Team Lead)',
      description: 'Led the team and was selected as Top 5 for the Real Eye deepfake detection system',
      icon: Zap,
      color: 'from-blue-500 to-cyan-500',
      link: 'https://drive.google.com/file/d/198NL34Akxl9M9Z6RSeG2fJR-PozxVCgd/view?usp=sharing'
    },
    {
      title: 'Problem Solving',
      position: '160+ Problems',
      description: 'Solved 160+ problems on LeetCode to strengthen algorithmic skills',
      icon: Code2,
      color: 'from-green-500 to-emerald-600',
      link: 'https://leetcode.com/u/Suryaprakash0265'
    }
  ];

  // Subtle floating particles component
  const FloatingParticles = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-blue-400/30 to-purple-600/30 rounded-full animate-pulse"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 6}s`
          }}
        />
      ))}
    </div>
  );

  // Smooth animated background orbs
  const BackgroundOrbs = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div 
        className="absolute w-96 h-96 bg-gradient-to-r from-blue-400/10 to-purple-600/10 rounded-full blur-3xl transition-transform duration-[3000ms] ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`,
          left: '10%',
          top: '20%'
        }}
      />
      <div 
        className="absolute w-80 h-80 bg-gradient-to-r from-pink-400/8 to-red-500/8 rounded-full blur-3xl transition-transform duration-[4000ms] ease-out"
        style={{
          transform: `translate(${mousePosition.x * -0.008}px, ${mousePosition.y * -0.008}px)`,
          right: '10%',
          top: '60%'
        }}
      />
      <div 
        className="absolute w-72 h-72 bg-gradient-to-r from-cyan-400/6 to-blue-500/6 rounded-full blur-3xl transition-transform duration-[5000ms] ease-out"
        style={{
          transform: `translate(${mousePosition.x * 0.005}px, ${mousePosition.y * 0.005}px)`,
          left: '60%',
          bottom: '20%'
        }}
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-gray-900/90 backdrop-blur-xl border-b border-gray-800/30 z-50 transition-all duration-500">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 via-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient-x bg-300%">
                Suryaprakash B
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              {['About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact'].map((item) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="text-gray-300 hover:text-transparent hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-500 hover:bg-clip-text transition-all duration-500 relative group"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 group-hover:w-full transition-all duration-500"></span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <BackgroundOrbs />
        <FloatingParticles />
        
        {/* Subtle animated grid background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/5 to-purple-900/5"></div>
        <div 
          className="absolute inset-0 opacity-20 transition-opacity duration-1000"
          style={{
            backgroundImage: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.08) 0%, transparent 50%)`
          }}
        ></div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <div className={`transform transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            {/* Subtle animated sparkles */}
            <div className="absolute -top-10 left-1/2 transform -translate-x-1/2">
              <Sparkles className="w-6 h-6 text-yellow-400/60 animate-spin" style={{ animationDuration: '4s' }} />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 mt-32 relative">
              <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 via-blue-400 via-purple-400 via-pink-400 to-rose-400 bg-clip-text text-transparent animate-gradient-x bg-400% leading-tight drop-shadow-2xl">
                Suryaprakash B
              </span>
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-600/20 via-cyan-600/20 via-blue-600/20 via-purple-600/20 via-pink-600/20 to-rose-600/20 rounded-lg blur-xl opacity-50 animate-gradient-x bg-400%"></div>
            </h1>
            
            <div className="relative mb-8">
              <h2 className="text-3xl md:text-4xl text-gray-300 font-light relative z-10">
                Aspiring 
                <span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent font-semibold mx-2">
                  Full Stack Developer
                </span>
              </h2>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/10 to-transparent blur-xl"></div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-4xl mx-auto leading-relaxed">
              Third-year CSE (AI&ML) student and passionate Full-Stack Developer experienced in building 
              <span className="text-transparent bg-gradient-to-r from-green-300 to-blue-400 bg-clip-text font-semibold"> scalable and efficient web apps</span>. 
              I bring strong problem-solving skills and love turning ideas into 
              <span className="text-transparent bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text font-semibold"> real-world solutions</span>.
              I'm eager to contribute to impactful projects and gain hands-on industry experience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              <a 
                href="#contact" 
                className="group px-10 py-5 bg-gradient-to-r from-blue-600/80 via-purple-600/80 to-pink-600/80 text-white rounded-full font-semibold hover:shadow-2xl hover:shadow-purple-500/20 transform hover:scale-105 transition-all duration-700 relative overflow-hidden backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Get In Touch</span>
                  <Sparkles className="w-5 h-5 group-hover:animate-spin transition-transform duration-700" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600/80 via-purple-600/80 to-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </a>
              <a 
                href="#projects" 
                className="group px-10 py-5 border-2 border-gray-600/50 text-gray-300 rounded-full font-semibold hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600/80 hover:to-purple-600/80 hover:text-white transform hover:scale-105 transition-all duration-700 relative overflow-hidden backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center space-x-2">
                  <span>View My Work</span>
                  <Rocket className="w-5 h-5 group-hover:animate-bounce transition-transform duration-700" />
                </span>
              </a>
            </div>

            
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-gray-400/60" style={{ animationDuration: '3s' }} />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-blue-900/5 to-purple-900/5"></div>
        <FloatingParticles />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.about ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              About Me
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h3 className="text-3xl font-semibold mb-8 text-gray-200 flex items-center space-x-3">
                  <GraduationCap className="w-8 h-8 text-blue-400" />
                  <span>Education</span>
                </h3>
                
                <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-8 rounded-3xl border border-gray-700/30 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/5">
                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-gradient-to-r from-blue-500/80 to-purple-600/80 rounded-2xl group-hover:animate-pulse">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-200 mb-2">B.E. Computer Science and Engineering (AI&ML)</h4>
                      <p className="text-blue-400 font-medium text-lg">PSG College of Technology</p>
                      <p className="text-gray-400 mb-3">Aug 2023 – Present • Coimbatore</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300 font-medium">CGPA:</span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">8.3</span>
                        <span className="text-gray-400">(up to 4th semester)</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-8 rounded-3xl border border-gray-700/30 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-700 hover:shadow-2xl hover:shadow-purple-500/5">
                  <div className="flex items-start space-x-6">
                    <div className="p-4 bg-gradient-to-r from-purple-500/80 to-pink-600/80 rounded-2xl group-hover:animate-pulse">
                      <Star className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold text-gray-200 mb-2">HSC - 12th Grade</h4>
                      <p className="text-purple-400 font-medium text-lg">Nirmala Matha Convent Matric Hr. Sec. School</p>
                      <p className="text-gray-400 mb-3">May 2023 • Coimbatore</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-gray-300 font-medium">Percentage:</span>
                        <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">95.5%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-3xl font-semibold mb-8 text-gray-200 flex items-center space-x-3">
                  <Code2 className="w-8 h-8 text-purple-400" />
                  <span>Technologies</span>
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {technologies.map((tech, index) => (
                    <div 
                      key={tech.name}
                      className={`group flex items-center space-x-4 p-4 bg-gradient-to-r ${tech.color} rounded-2xl shadow-lg hover:shadow-2xl transform hover:scale-105 hover:rotate-1 transition-all duration-700 cursor-pointer`}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <Code2 className="w-6 h-6 text-white group-hover:animate-spin transition-transform duration-700" />
                      <span className="text-white font-semibold">{tech.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800/30 to-gray-900/30"></div>
        <BackgroundOrbs />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.experience ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Experience
            </h2>
            
            <div className="space-y-12">
              {[
                {
                  title: 'Technical Team Member',
                  company: 'Students Union • PSG Tech',
                  period: 'Aug 2024 – Present',
                  points: [
                    'Built a RAG-based chatbot used by 500+ students for college-related queries.',
                    'Automated e-certificate generation for 1,000+ students across 35+ events, saving manual effort.'
                  ],
                  icon: Briefcase,
                  gradient: 'from-blue-500/80 to-purple-600/80'
                },
                {
                  title: 'Event Planning Team Member',
                  company: 'CSE Association • PSG Tech',
                  period: 'Oct 2024 – Present',
                  points: [
                    'Managed Code Rush and multiple technical events for 150+ participants; handled logistics and coordination.',
                    'Contributed to planning and marketing efforts, ensuring seamless execution and high participant engagement.'
                  ],
                  icon: Users,
                  gradient: 'from-purple-500/80 to-pink-600/80'
                },
                {
                  title: 'Technical Team Member',
                  company: 'GitHub Campus Club • PSG Tech',
                  period: 'Oct 2024 – Present',
                  points: [
                    'Helped organize Codopoly and Git Together, engaging 100+ students in tech and community activities.',
                    'Contributed to event planning, content creation, and tech setup for seamless delivery.'
                  ],
                  icon: Github,
                  gradient: 'from-gray-600/80 to-gray-800/80'
                }
              ].map((exp, index) => (
                <div 
                  key={exp.title}
                  className="group bg-gradient-to-br from-gray-800/20 to-gray-900/20 p-10 rounded-3xl border border-gray-700/20 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/5 transform hover:scale-102"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start space-x-6">
                    <div className={`p-5 bg-gradient-to-r ${exp.gradient} rounded-2xl group-hover:animate-pulse shadow-lg`}>
                      <exp.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-200 mb-2 group-hover:text-white transition-colors duration-500">{exp.title}</h3>
                      <p className="text-blue-400 font-medium text-lg mb-2">{exp.company}</p>
                      <p className="text-gray-400 mb-6">{exp.period}</p>
                      <ul className="space-y-3">
                        {exp.points.map((point, pointIndex) => (
                          <li key={pointIndex} className="flex items-start space-x-3 text-gray-300 group-hover:text-gray-200 transition-colors duration-500">
                            <Zap className="w-5 h-5 text-yellow-400/80 mt-0.5 flex-shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/5 to-pink-900/5"></div>
        <FloatingParticles />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.projects ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-pink-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
              {projects.map((project, index) => (
                <div 
                  key={project.title}
                  className="group relative bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-8 rounded-3xl border border-gray-700/20 backdrop-blur-sm hover:border-transparent transition-all duration-700 transform hover:scale-105 hover:rotate-1 cursor-pointer overflow-hidden"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  {/* Subtle animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-700`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-6">
                      <h3 className="text-2xl font-semibold text-gray-200 group-hover:text-white transition-colors duration-500">
                        {project.title}
                      </h3>
                      <div className="flex space-x-3">
                        <a href={project.links.repo} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700/30 rounded-full hover:bg-gray-600/30 transition-all duration-500 transform hover:scale-110 hover:rotate-6">
                          <Github className="w-5 h-5 text-gray-300 hover:text-white" />
                        </a>
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-700/30 rounded-full hover:bg-gray-600/30 transition-all duration-500 transform hover:scale-110 hover:rotate-6">
                          <ExternalLink className="w-5 h-5 text-gray-300 hover:text-white" />
                        </a>
                      </div>
                    </div>
                    
                    <p className="text-gray-400 mb-6 leading-relaxed group-hover:text-gray-300 transition-colors duration-500">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech, techIndex) => (
                        <span 
                          key={tech} 
                          className="px-4 py-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/20 text-blue-300 text-sm rounded-full backdrop-blur-sm hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-500"
                          style={{ animationDelay: `${techIndex * 100}ms` }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Trophy className="w-6 h-6 text-yellow-400/80" />
                      <span className="text-yellow-300/90 font-medium">{project.award}</span>
                    </div>
                  </div>
                  
                  {/* Subtle hover effect sparkles */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                    <Sparkles className="w-5 h-5 text-yellow-400/60 animate-spin" style={{ animationDuration: '4s' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800/30 to-gray-900/30"></div>
        <BackgroundOrbs />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.achievements ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-600 bg-clip-text text-transparent">
              Achievements
            </h2>
            
            <div className="grid md:grid-cols-2 gap-10">
              {achievements.map((achievement, index) => (
                <div 
                  key={achievement.title}
                  className="group bg-gradient-to-br from-gray-800/20 to-gray-900/20 p-10 rounded-3xl border border-gray-700/20 backdrop-blur-sm hover:border-yellow-500/30 transition-all duration-700 hover:shadow-2xl hover:shadow-yellow-500/5 transform hover:scale-105 cursor-pointer relative"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-start space-x-6">
                    <div className={`p-5 bg-gradient-to-r ${achievement.color} rounded-2xl group-hover:animate-bounce shadow-lg`}>
                      <achievement.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-200 mb-2 group-hover:text-white transition-colors duration-500">{achievement.title}</h3>
                      <p className="text-yellow-400/90 font-medium text-lg mb-4">{achievement.position}</p>
                      <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-500 leading-relaxed">{achievement.description}</p>
                      {achievement.link && (
                        <a 
                          href={achievement.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 mt-4 text-blue-400 hover:text-blue-300 transition-colors duration-300"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span>View Certificate</span>
                        </a>
                      )}
                    </div>
                  </div>
                  
                  {/* Achievement badge */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:scale-110">
                    <div className="w-10 h-10 bg-gradient-to-r from-yellow-400/80 to-orange-500/80 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800/30 to-gray-900/30"></div>
        <FloatingParticles />
        
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.skills ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-center mb-20 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
            
            <div className="grid md:grid-cols-2 gap-16">
              {/* Technical Skills */}
              <div className="space-y-8">
                <h3 className="text-3xl font-semibold mb-8 text-gray-200 flex items-center space-x-3">
                  <Code2 className="w-8 h-8 text-cyan-400" />
                  <span>Technical Skills</span>
                </h3>
                
                <div className="space-y-6">
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-cyan-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-cyan-400 mb-4">Full Stack Development</h4>
                    <p className="text-gray-300">Building end-to-end web applications with modern frameworks and technologies</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-blue-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-blue-400 mb-4">Database Management Systems</h4>
                    <p className="text-gray-300">Designing and managing databases using MongoDB and MySQL</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-purple-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-purple-400 mb-4">Data Structures & Algorithms</h4>
                    <p className="text-gray-300">Strong problem-solving skills with 160+ LeetCode problems solved</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-green-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-green-400 mb-4">Operating Systems & Computer Networks</h4>
                    <p className="text-gray-300">Understanding of system fundamentals and network protocols</p>
                  </div>
                </div>
              </div>

              {/* Soft Skills */}
              <div className="space-y-8">
                <h3 className="text-3xl font-semibold mb-8 text-gray-200 flex items-center space-x-3">
                  <Users className="w-8 h-8 text-pink-400" />
                  <span>Soft Skills</span>
                </h3>
                
                <div className="space-y-6">
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-pink-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-pink-400 mb-4">Presentation Skills</h4>
                    <p className="text-gray-300">Effectively communicating ideas and technical concepts to diverse audiences</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-orange-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-orange-400 mb-4">Leadership</h4>
                    <p className="text-gray-300">Leading teams in hackathons and technical events with proven success</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-yellow-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-yellow-400 mb-4">Problem Solving</h4>
                    <p className="text-gray-300">Analytical thinking and creative solutions to complex technical challenges</p>
                  </div>
                  
                  <div className="group bg-gradient-to-br from-gray-800/30 to-gray-900/30 p-6 rounded-2xl border border-gray-700/30 backdrop-blur-sm hover:border-teal-500/30 transition-all duration-700">
                    <h4 className="text-xl font-semibold text-teal-400 mb-4">Team Collaboration</h4>
                    <p className="text-gray-300">Working effectively in cross-functional teams and event planning</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/20 to-pink-900/20"></div>
        <FloatingParticles />
        <BackgroundOrbs />
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className={`transform transition-all duration-1000 ${isVisible.contact ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <h2 className="text-5xl font-bold text-white mb-8">
              Let's Build Something Amazing Together
            </h2>
            <p className="text-2xl text-blue-100 mb-16 max-w-3xl mx-auto leading-relaxed">
              I'm always excited to work on new projects and collaborate with fellow developers. 
              Let's turn your ideas into 
              <span className="text-transparent bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text font-bold"> reality</span>!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-8 justify-center items-center mb-16">
              <a 
                href="mailto:suryaprakashb265@gmail.com"
                className="group flex items-center space-x-4 px-10 py-6 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 hover:shadow-2xl transform hover:scale-105 transition-all duration-700 border border-white/20"
              >
                <Mail className="w-6 h-6 group-hover:animate-bounce" />
                <span>suryaprakashb265@gmail.com</span>
              </a>
              
              <a 
                href="tel:+917339143171"
                className="group flex items-center space-x-4 px-10 py-6 bg-white/10 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white hover:text-gray-900 hover:shadow-2xl transform hover:scale-105 transition-all duration-700 border border-white/20"
              >
                <span className="w-6 h-6 group-hover:animate-bounce">📱</span>
                <span>+91 7339143171</span>
              </a>
              
              <div className="flex items-center space-x-4 px-10 py-6 bg-white/10 backdrop-blur-sm text-white rounded-full border border-white/20">
                <MapPin className="w-6 h-6 text-pink-400" />
                <span>Coimbatore, Tamil Nadu</span>
              </div>
            </div>
            
            <div className="flex justify-center space-x-8">
              {[
                { href: "https://linkedin.com/in/surya-prakash-b-347a02288", icon: Linkedin, color: "from-blue-600/80 to-blue-800/80" },
                { href: "https://github.com/Surya0265", icon: Github, color: "from-gray-700/80 to-gray-900/80" }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-6 bg-gradient-to-r ${social.color} rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 hover:rotate-6 transition-all duration-700`}
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <social.icon className="w-8 h-8 text-white group-hover:animate-spin transition-transform duration-700" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800/50 py-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/10 via-purple-900/10 to-pink-900/10"></div>
        <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
          <p className="text-gray-400 text-lg">
            © 2025 Suryaprakash B. Crafted with 
            <span className="text-red-500 mx-2">❤️</span> 
            using React & TypeScript
          </p>
          <div className="mt-4 flex justify-center space-x-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 text-yellow-400/60" style={{ animationDelay: `${i * 0.2}s` }} />
            ))}
          </div>
        </div>
      </footer>

      {/* Custom CSS for smooth animations */}
      <style>{`
        @keyframes gradient-x {
          0%, 100% {
            background-size: 400% 400%;
            background-position: left center;
          }
          50% {
            background-size: 400% 400%;
            background-position: right center;
          }
        }
        .animate-gradient-x {
          animation: gradient-x 8s ease infinite;
        }
        .bg-400\\% {
          background-size: 400%;
        }
        .hover\\:scale-102:hover {
          transform: scale(1.02);
        }
      `}</style>
    </div>
  );
}

export default App;