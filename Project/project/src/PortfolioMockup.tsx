import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import SplitText from './SplitText';
import GridScan from './components/GridScan';
import { 
  Github, Linkedin, MessageSquare, Award, Megaphone, Calendar, 
  Database, Code, Cpu, Layers, ArrowRight, ExternalLink, Terminal, 
  Activity, GitBranch, Server, Globe, Zap, BookOpen, Trophy, User,
  GraduationCap, School
} from 'lucide-react';

const PortfolioMockup = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 overflow-x-hidden">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-500 origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-[#020617]/80 backdrop-blur-md z-40 border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="font-bold text-xl tracking-tight text-slate-100 flex items-center gap-2"
          >
            <Terminal size={20} className="text-blue-500" />
            <span>SB.</span>
          </motion.div>
          
          <div className="hidden md:flex items-center space-x-6">
            {['About', 'Education', 'Experience', 'Projects', 'Achievements', 'Skills'].map((item, i) => (
              <motion.a 
                key={item} 
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="text-sm font-medium text-slate-400 hover:text-blue-400 transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-500 transition-all group-hover:w-full opacity-0 group-hover:opacity-100"></span>
              </motion.a>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-4"
          >
            <a href="https://linkedin.com/in/surya-prakash-b-347a02288" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="https://github.com/Surya0265" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors"><Github size={20} /></a>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen pt-32 pb-20 px-6 relative flex items-center justify-center overflow-hidden">
        {/* Background Grid Scan */}
        <div className="absolute inset-0 z-0">
             <GridScan
                sensitivity={0.55}
                lineThickness={2}
                linesColor="#1e3a8a"
                gridScale={0.1}
                scanColor="#3b82f6"
                scanOpacity={0.4}
                enablePost
                bloomIntensity={0.6}
                chromaticAberration={0.002}
                noiseIntensity={0.01}
                enableInteraction={false}
              />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center relative z-10 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 mb-6 px-3 py-1 border border-blue-500/30 bg-blue-500/10 rounded-full text-xs font-semibold text-blue-400 tracking-wide uppercase"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              System Online
            </motion.div>
            
            <div className="mb-6 flex flex-col items-center">
              <SplitText
                text="SURYAPRAKASH B"
                className="text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight"
                delay={50}
                duration={0.6}
                ease="power3.out"
                splitType="chars"
                from={{ opacity: 0, y: 40 }}
                to={{ opacity: 1, y: 0 }}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="center"
                onLetterAnimationComplete={handleAnimationComplete}
              />
              <span className="block text-2xl lg:text-3xl font-normal text-slate-400 mt-2">
               Aspiring<span className="text-blue-400"> Full-Stack  </span> Developer
              </span>
            </div>
            
          
            
            <div className="flex gap-4 justify-center">
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-blue-500 text-gray-100 font-bold rounded-sm hover:bg-blue-400 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects <ArrowRight size={18} />
              </motion.button>
              <motion.button 
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 border border-slate-700 text-slate-300 font-medium rounded-sm hover:border-slate-500 transition-colors"
                onClick={() => window.location.href = 'mailto:suryaprakashb265@gmail.com'}
              >
                Contact Me
              </motion.button>
            </div>
          </motion.div>


        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#0f172a] relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-bold text-white mb-12 flex items-center gap-4"
            >
                <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
                About Me
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
                    className="relative group"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-500"></div>
                    <div className="relative">
                        <img 
                            src="/gibli photo.png" 
                            alt="Suryaprakash B" 
                            className="rounded-2xl w-full h-auto shadow-2xl border border-slate-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent rounded-2xl"></div>
                    </div>
                </motion.div>

                {/* Text Section */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.3, delay: 0.2 }}
                    className="space-y-6"
                >
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="text-slate-300 text-lg leading-relaxed"
                    >
                        I'm a <span className="text-blue-400 font-semibold">pre-final-year CSE (AI&ML) student</span> and a passionate Full-Stack Developer experienced in building scalable and efficient web applications.
                    </motion.p>
                    
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="text-slate-400 text-base leading-relaxed"
                    >
                        I bring strong problem-solving skills and love turning ideas into real-world solutions. I'm eager to contribute to impactful projects and gain valuable hands-on industry experience.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        className="flex flex-wrap gap-3 pt-4"
                    >
                        {['Problem Solving', 'Team Leadership', 'Quick Learner'].map((skill, i) => (
                            <motion.span
                                key={skill}
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.7 + i * 0.1 }}
                                whileHover={{ scale: 1.05, y: -2 }}
                                className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-lg text-blue-400 text-sm font-medium"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.8 }}
                        className="flex gap-4 pt-4"
                    >
                        <a href="mailto:suryaprakashb265@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">
                            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.95 }}>
                                suryaprakashb265@gmail.com
                            </motion.div>
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Education Section - Removed as it is now in Timeline */}
      {/* <section id="education" className="py-20 bg-[#020617]">
        <div className="max-w-5xl mx-auto px-6">
            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-white mb-12 flex items-center gap-4"
            >
                <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
                Education
            </motion.h2>

            <div className="grid gap-6">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-colors"
                >
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white">B.E. Computer Science and Engineering (AI&ML)</h3>
                    </div>
                    <p className="text-slate-400 mb-2">PSG College of Technology – Coimbatore</p>
                    <p className="text-sm text-slate-500">Up to 4th semester</p>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/30 transition-colors"
                >
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-bold text-white">HSC - 12th Grade</h3>
                    </div>
                    <p className="text-slate-400">Nirmala Matha Convent Matric Hr. Sec. School – Coimbatore</p>
                </motion.div>
            </div>
        </div>
      </section> */}

      {/* Experience & Education Timeline */}
      <section id="experience" className="py-32 bg-[#0f172a] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-20 flex items-center gap-4"
          >
            <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
            My Journey
          </motion.h2>

          <div className="relative pl-8 md:pl-0">
            {/* Central Rail */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2">
              <motion.div 
                className="absolute top-0 left-0 w-full bg-gradient-to-b from-blue-500 via-blue-400 to-blue-600"
                style={{ height: "100%", boxShadow: "0 0 15px rgba(59,130,246,0.5)" }}
                initial={{ height: "0%" }}
                whileInView={{ height: "100%" }}
                transition={{ duration: 2.5, ease: "easeInOut" }}
                viewport={{ once: true }}
              />
            </div>

            {/* Node 1 - School */}
            <TimelineNode 
              side="left"
              title="HSC - 12th Grade"
              org="Nirmala Matha Convent Matric Hr. Sec. School"
              icon={<School size={18} />}
            >
               <div className="mt-4">
                  <p className="text-slate-400 text-sm">Completed with 95.5%.</p>
               </div>
            </TimelineNode>

            {/* Node 2 - College */}
            <TimelineNode 
              side="right"
              title="B.E. Computer Science and Engineering (AI&ML)"
              org="PSG College of Technology"
              icon={<GraduationCap size={18} />}
            >
               <div className="mt-4">
                  <p className="text-slate-400 text-sm">Currently pursuing. Gaining deep knowledge in AI, ML, and Full Stack Development.</p>
               </div>
            </TimelineNode>

            {/* Node 3 - Experience 1 */}
            <TimelineNode 
              side="left"
              title="Technical Team Member"
              org="GitHub Campus Club – PSG Tech"
              icon={<Github size={18} />}
            >
               <div className="mt-4">
                  <p className="text-slate-400 text-sm">Helped organize Codopoly and Git Together, engaging 100+ students. Contributed to event planning, content creation, and tech setup.</p>
               </div>
            </TimelineNode>

            {/* Node 4 - Experience 2 */}
            <TimelineNode 
              side="right"
              title="Associate Vertical Head (Publicity)"
              org="CSE Association – PSG Tech"
              icon={<Megaphone size={18} />}
            >
               <div className="mt-4">
                  <p className="text-slate-400 text-sm">Led publicity campaigns for flagship technical events. Contributed to planning and promotion strategies to ensure successful execution.</p>
               </div>
            </TimelineNode>

            {/* Node 5 - Experience 3 */}
            <TimelineNode 
              side="left"
              title="Technical Team Coordinator"
              org="Students Union – PSG Tech"
              icon={<Terminal size={18} />}
            >
              <div className="flex flex-col gap-3 mt-4">
                <p className="text-slate-400 text-sm">Built a RAG-based chatbot used by 500+ students for college events-related queries. Automated e-certificate generation for 1,000+ students across 35+ events.</p>
              </div>
            </TimelineNode>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 bg-[#020617]">
        <div className="max-w-6xl mx-auto">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-16 flex items-center gap-4"
          >
            <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
            Project Matrix
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Project 1 */}
            <ProjectCard 
              title="CareerNav"
              subtitle="AI-Driven Career Guidance Platform"
              icon={<Cpu size={24} />}
              tags={['React.js', 'TypeScript', 'Express.js', 'MongoDB', 'Python']}
              delay={0.1}
            >
              <p className="text-slate-400 text-sm mt-4">Built a platform for career timeline planning with personalized job and learning recommendations. Integrated AI-driven modules for career planning.</p>
            </ProjectCard>

            {/* Project 2 */}
            <ProjectCard 
              title="Event Management System"
              subtitle="Role-based Event Platform"
              icon={<Calendar size={24} />}
              tags={['Node.js', 'PostgreSQL', 'React.js', 'TypeScript']}
              delay={0.2}
            >
              <p className="text-slate-400 text-sm mt-4">Managed event registrations, scheduling, teams, and feedback with secure role-based access. Built RESTful APIs supporting multiple user roles.</p>
            </ProjectCard>

            {/* Project 3 */}
            <ProjectCard 
              title="Attendance Tracker"
              subtitle="Meeting Attendance System"
              icon={<Database size={24} />}
              tags={['Node.js', 'MongoDB', 'React.js']}
              delay={0.3}
            >
              <p className="text-slate-400 text-sm mt-4">Built an attendance tracker to help vertical heads mark and update meeting attendance for 200+ members. Provided clear attendance reports.</p>
            </ProjectCard>

            {/* Project 4 */}
            <ProjectCard 
              title="RAG Chatbot"
              subtitle="Real-time Student Query Bot"
              icon={<MessageSquare size={24} />}
              tags={['Python', 'Flask', 'LangChain']}
              delay={0.4}
            >
              <p className="text-slate-400 text-sm mt-4">Developed a real-time Retrieval-Augmented Generation (RAG) chatbot for student queries.</p>
            </ProjectCard>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-20 bg-[#0f172a]">
        <div className="max-w-5xl mx-auto px-6">
            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold text-white mb-12 flex items-center gap-4"
            >
                <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
                Achievements
            </motion.h2>

            <div className="grid gap-6 md:grid-cols-3">
                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                    <Trophy className="text-blue-500 mb-4" size={32} />
                    <h3 className="text-lg font-bold text-white mb-2">NexTech Hackathon 2023 Winner</h3>
                    <p className="text-slate-400 text-sm">1st Place at Kriya, PSG Tech’s Tech Fest (300+ participants).</p>
                </motion.div>

                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                    <Trophy className="text-blue-500 mb-4" size={32} />
                    <h3 className="text-lg font-bold text-white mb-2">HackSphere 2025 Winner</h3>
                    <p className="text-slate-400 text-sm">Led a team to win a 24-hour hackathon with 150+ participants, designing an intelligent health records system.</p>
                </motion.div>

                <motion.div 
                    whileHover={{ y: -5 }}
                    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 transition-all"
                >
                    <Award className="text-blue-500 mb-4" size={32} />
                    <h3 className="text-lg font-bold text-white mb-2">Ideathon Finalist</h3>
                    <p className="text-slate-400 text-sm">Reached Top 5 among 200+ teams (Team Lead).</p>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section id="skills" className="py-32 bg-[#020617] border-t border-slate-900">
        <div className="max-w-5xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-16 flex items-center gap-4"
          >
            <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span> 
            Technical Capabilities
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <SkillColumn 
              title="Languages" 
              icon={<Code size={18} />} 
              skills={['C', 'Python', 'HTML', 'JavaScript', 'Java']} 
              delay={0}
            />
            <SkillColumn 
              title="Frameworks" 
              icon={<Layers size={18} />} 
              skills={['React.js', 'Node.js', 'Express.js', 'Flask']} 
              delay={0.1}
            />
            <SkillColumn 
              title="Databases & Tools" 
              icon={<Database size={18} />} 
              skills={['MongoDB', 'MySQL', 'Git']} 
              delay={0.2}
            />
             <SkillColumn 
              title="Core Concepts" 
              icon={<Cpu size={18} />} 
              skills={['OS', 'DBMS', 'OOPS', 'DSA']} 
              delay={0.3}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#010409] text-slate-500 py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0 flex items-center gap-2">
            <Terminal size={16} className="text-blue-500" />
            <span className="font-bold text-slate-300 text-lg">SB.</span>
            <span className="text-xs ml-2 border-l border-slate-800 pl-2">System Status: Operational</span>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="https://linkedin.com/in/surya-prakash-b-347a02288" className="hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="https://github.com/Surya0265" className="hover:text-blue-400 transition-colors">GitHub</a>
            <a href="mailto:suryaprakashb265@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Sub-components for cleaner code

const TimelineNode = ({ side, title, org, icon, children }: { side: 'left' | 'right', title: string, org: string, icon: React.ReactNode, children?: React.ReactNode }) => {
  const isLeft = side === 'left';
  return (
    <motion.div 
      initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
      className={`relative mb-16 md:flex justify-between items-center w-full group ${!isLeft ? 'flex-row-reverse' : ''}`}
    >
      <div className={`md:w-[45%] mb-4 md:mb-0 ${isLeft ? 'md:text-right pr-8' : 'md:text-left pl-8'} order-1`}>
        <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{title}</h3>
        <p className="text-slate-500 font-medium flex items-center gap-2 justify-end">
          {isLeft && org}
          {isLeft && <span className="text-blue-500">{icon}</span>}
          {!isLeft && <span className="text-blue-500">{icon}</span>}
          {!isLeft && org}
        </p>
      </div>
      
      <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-[#020617] border-2 border-blue-500 rounded-full -translate-x-[5px] md:-translate-x-1/2 z-10 order-2 shadow-[0_0_10px_rgba(59,130,246,0.5)] group-hover:scale-125 transition-transform"></div>

      <div className={`md:w-[45%] ${isLeft ? 'pl-8' : 'pr-8'} order-3`}>
        {children}
      </div>
    </motion.div>
  );
};

const ProjectCard = ({ title, subtitle, icon, children, delay, tags }: { title: string, subtitle: string, icon: React.ReactNode, children: React.ReactNode, delay: number, tags?: string[] }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -5 }}
    className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 hover:border-blue-500/50 shadow-lg hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between group h-full"
  >
    <div>
        <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-slate-800/50 rounded-lg text-blue-500 group-hover:text-blue-400 transition-colors">{icon}</div>
        <ExternalLink size={16} className="text-slate-600 group-hover:text-blue-400 transition-colors" />
        </div>
        <div>
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">{title}</h3>
        <p className="text-slate-500 text-sm mb-4">{subtitle}</p>
        </div>
        {tags && (
            <div className="flex flex-wrap gap-2 mb-4">
                {tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-slate-800 text-slate-300 rounded border border-slate-700">{tag}</span>
                ))}
            </div>
        )}
    </div>
    {children}
  </motion.div>
);

const SkillColumn = ({ title, icon, skills, delay }: { title: string, icon: React.ReactNode, skills: string[], delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
  >
    <h3 className="text-sm font-bold text-blue-500 uppercase tracking-wider mb-6 flex items-center gap-2">
      {icon} {title}
    </h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, i) => (
        <motion.span 
          key={skill} 
          whileHover={{ scale: 1.05, backgroundColor: "rgba(59,130,246,0.1)", borderColor: "rgba(59,130,246,0.5)" }}
          className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-medium rounded text-sm transition-all cursor-default"
        >
          {skill}
        </motion.span>
      ))}
    </div>
  </motion.div>
);

export default PortfolioMockup;
