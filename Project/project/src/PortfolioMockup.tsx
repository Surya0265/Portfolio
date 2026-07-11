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
      <section className="min-h-screen pt-20 pb-20 px-6 relative flex items-center justify-center overflow-hidden">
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
                className="text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-tight whitespace-nowrap"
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
                className="px-5 py-3 md:px-8 md:py-4 text-sm md:text-base bg-blue-500 text-gray-100 font-bold rounded-sm hover:bg-blue-400 transition-colors flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              >
                View Projects <ArrowRight size={18} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.05)" }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-3 md:px-8 md:py-4 text-sm md:text-base border border-slate-700 text-slate-300 font-medium rounded-sm hover:border-slate-500 transition-colors"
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
                  src={`${import.meta.env.BASE_URL}gibli-photo.png`}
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
                I'm a <span className="text-blue-400 font-semibold">final-year CSE (AI&ML) student</span> and a passionate Full-Stack Developer experienced in building scalable and efficient web applications.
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

      {/* Internship Experience */}
      <section id="internship" className="py-20 px-6 bg-[#020617]">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-white mb-16 flex items-center gap-4"
          >
            <span className="w-12 h-1 bg-blue-500 block shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
            Professional Experience
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-slate-900/50 p-8 rounded-2xl border border-slate-800"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-8 gap-4">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                  <Code className="text-blue-500" /> Application Developer Intern
                </h3>
                <p className="text-lg text-blue-400 mt-1">Pricol Limited – Coimbatore</p>
              </div>
              <div className="flex flex-col gap-2 items-end">
                <div className="text-slate-400 text-sm font-medium bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700/50 w-fit">
                  4 May 2026 – 3 July 2026
                </div>
                <a href="https://drive.google.com/file/d/1nkTrqofNCwW4AGFxRB7ebVsx0VWJz818/view?usp=sharing" target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors pr-2">
                  <ExternalLink size={14} /> View Certificate
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Project 1 */}
              <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors group">
                <h4 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-blue-300 transition-colors">Reimbursement Management System</h4>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  Developed an enterprise reimbursement management system with role-based access control for Employees, HR, HR Head, Finance, and Admin, enabling automated claim submission, eligibility verification, multi-level approvals, audit logging, and email notifications.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'Laravel 11', 'MySQL'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-blue-500/10 text-blue-300 rounded border border-blue-500/20">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Project 2 */}
              <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 hover:border-blue-500/30 transition-colors group">
                <h4 className="text-xl font-bold text-slate-200 mb-3 group-hover:text-blue-300 transition-colors">Intelligent OCR Invoice Processing</h4>
                <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                  Built an AI-powered OCR invoice processing system that extracts structured data from digital PDFs and scanned invoices using PaddleOCR and PyMuPDF, enabling document validation and invoice management.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React.js', 'FastAPI', 'Python', 'MySQL', 'PaddleOCR'].map(tag => (
                    <span key={tag} className="text-xs px-2 py-1 bg-blue-500/10 text-blue-300 rounded border border-blue-500/20">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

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
            <div className="absolute left-[6px] md:left-1/2 top-0 bottom-0 w-px bg-slate-800 md:-translate-x-1/2">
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
                <p className="text-slate-400 text-sm">Currently pursuing (CGPA: 8.22/10). Gaining deep knowledge in AI, ML, and Full Stack Development.</p>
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
                <p className="text-slate-400 text-sm">Helped organize Git Wars and Git Together, engaging 100+ students through technical community events.</p>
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
                <p className="text-slate-400 text-sm">Led publicity initiatives and coordinated promotional strategies for flagship technical events of the association.</p>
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
                <p className="text-slate-400 text-sm">Built AI-powered solutions including a RAG based chatbot with LangChain and Vector DB integration impacting 500+ students.</p>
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


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Project 2 */}
            <ProjectCard
              title="Microservice-Based EMS"
              subtitle="Event Management System"
              icon={<Calendar size={24} />}
              tags={['Express.js', 'MongoDB', 'React.js', 'TypeScript']}
              delay={0.2}
              link="https://csea.psgtech.ac.in/"
            >
              <p className="text-slate-400 text-sm mt-4">Engineered event-related services serving 1,000+ users with secure authentication and role-based access control. Designed REST APIs for event workflows.</p>
            </ProjectCard>
            {/* Project 3 */}
            <ProjectCard
              title="Kural AI"
              subtitle="Offline Edge AI Emotional Companion"
              icon={<MessageSquare size={24} />}
              tags={['React Native', 'SQLite', 'Qwen 2.5 SLM', 'QLoRA']}
              delay={0.3}
              link="https://github.com/Surya0265/KuralAI"
            >
              <p className="text-slate-400 text-sm mt-4">Built a fully offline Edge AI emotional companion providing personalized guidance. Fine-tuned a lightweight SLM and integrated it into a mobile app with on-device inference.</p>
            </ProjectCard>
            {/* Project 1 */}
            <ProjectCard
              title="CareerNav"
              subtitle="AI-Driven Career Guidance Platform"
              icon={<Cpu size={24} />}
              tags={['React.js', 'TypeScript', 'Express.js', 'MongoDB', 'Python']}
              delay={0.1}
              link="https://github.com/Surya0265/CareerNav"
            >
              <p className="text-slate-400 text-sm mt-4">Built a platform for career timeline planning with personalized job and learning recommendations. Integrated AI-driven modules for career planning.</p>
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
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -5 }}
              onClick={() => window.open('https://drive.google.com/file/d/1e_AVKvEAxlphp0tgRr43BrpdtdPAkkIH/view?usp=sharing', '_blank')}
              className="bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-6 rounded-2xl border border-slate-800/50 hover:border-yellow-500/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <Trophy className="text-yellow-500 group-hover:text-yellow-400 transition-colors" size={32} />
                <ExternalLink size={16} className="text-slate-600 group-hover:text-yellow-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">NexTech Hackathon 2023 Winner</h3>
              <p className="text-slate-400 text-sm">1st Place at Kriya, PSG Tech's Tech Fest (300+ participants).</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              onClick={() => window.open('https://drive.google.com/file/d/1u_adJTrJNIIwyTIAYVeTiWNOtBtCeo8p/view?usp=sharing', '_blank')}
              className="bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-6 rounded-2xl border border-slate-800/50 hover:border-yellow-500/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <Trophy className="text-yellow-500 group-hover:text-yellow-400 transition-colors" size={32} />
                <ExternalLink size={16} className="text-slate-600 group-hover:text-yellow-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">HackSphere 2025 Winner</h3>
              <p className="text-slate-400 text-sm">Led a team to win a 24-hour hackathon with 150+ participants, designing an intelligent health records system.</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              whileHover={{ y: -5 }}
              onClick={() => window.open('https://drive.google.com/file/d/198NL34Akxl9M9Z6RSeG2fJR-PozxVCgd/view?usp=sharing', '_blank')}
              className="bg-gradient-to-br from-slate-900/80 to-slate-800/40 p-6 rounded-2xl border border-slate-800/50 hover:border-purple-500/40 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <Award className="text-purple-500 group-hover:text-purple-400 transition-colors" size={32} />
                <ExternalLink size={16} className="text-slate-600 group-hover:text-purple-400 transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">Ideathon Finalist</h3>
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
              skills={['Python', 'C', 'C++', 'Java', 'JavaScript']}
              delay={0}
            />
            <SkillColumn
              title="Frameworks"
              icon={<Layers size={18} />}
              skills={['React.js', 'Express.js', 'Flask', 'Laravel', 'FastAPI', 'React Native']}
              delay={0.1}
            />
            <SkillColumn
              title="Databases & Tools"
              icon={<Database size={18} />}
              skills={['MongoDB', 'MySQL', 'SQLite', 'Git', 'GitHub']}
              delay={0.2}
            />
            <SkillColumn
              title="Core Concepts"
              icon={<Cpu size={18} />}
              skills={['Full Stack Dev', 'OOPS', 'OS', 'DBMS', 'DSA']}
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
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
      className={`relative mb-12 sm:mb-16 md:mb-20 md:flex justify-between items-start w-full group ${!isLeft ? 'md:flex-row-reverse' : ''}`}
    >
      {/* Content Card */}
      <div className={`ml-6 md:ml-0 md:w-[45%] ${isLeft ? 'md:text-right md:pr-10' : 'md:text-left md:pl-10'} order-1`}>
        <div className="bg-slate-900/60 backdrop-blur-sm p-4 sm:p-5 rounded-xl border border-slate-800/50 hover:border-blue-500/40 transition-all duration-300 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]">
          <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors duration-300">{title}</h3>
          <p className={`text-slate-500 font-medium text-xs sm:text-sm flex items-center gap-2 flex-wrap mt-1 ${isLeft ? 'md:justify-end' : 'md:justify-start'}`}>
            <span className="text-blue-500">{icon}</span>
            {org}
          </p>
          <div className="mt-2 sm:mt-3 text-slate-400 text-xs sm:text-sm">{children}</div>
        </div>
      </div>

      {/* Animated Node with Pulse */}
      <div className="absolute left-[-33px] top-2 md:top-0 md:left-1/2 md:-translate-x-1/2 w-4 h-4 sm:w-5 sm:h-5 z-10 order-2">
        <motion.div
          className="w-full h-full bg-[#020617] border-2 border-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.6)] group-hover:shadow-[0_0_25px_rgba(59,130,246,0.9)] transition-shadow duration-500"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
        />
        <motion.div
          className="absolute inset-0 border-2 border-blue-400 rounded-full"
          initial={{ scale: 1, opacity: 0.6 }}
          animate={{ scale: 2, opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      </div>

      <div className="hidden md:block md:w-[45%] order-3"></div>
    </motion.div>
  );
};

const ProjectCard = ({ title, subtitle, icon, children, delay, tags, link }: { title: string, subtitle: string, icon: React.ReactNode, children: React.ReactNode, delay: number, tags?: string[], link?: string }) => {
  const handleClick = () => {
    if (link) window.open(link, '_blank');
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      onClick={handleClick}
      className="relative bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-800/50 p-6 rounded-2xl border border-slate-800/50 hover:border-blue-500/50 shadow-xl hover:shadow-blue-500/20 transition-all duration-300 flex flex-col justify-between group h-full backdrop-blur-sm overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full" />
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-blue-600/10 rounded-xl text-blue-400 group-hover:text-blue-300 transition-colors border border-blue-500/20">{icon}</div>
          {link && <ExternalLink size={16} className="text-slate-600 group-hover:text-blue-400 transition-colors" />}
        </div>
        <div>
          <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{title}</h3>
          <p className="text-slate-500 text-sm mb-4">{subtitle}</p>
        </div>
        {tags && (
          <div className="flex flex-wrap gap-2 mb-4">
            {tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-1 bg-slate-800/80 text-slate-300 rounded-lg border border-slate-700/50">{tag}</span>
            ))}
          </div>
        )}
      </div>
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};

const SkillColumn = ({ title, icon, skills, delay }: { title: string, icon: React.ReactNode, skills: string[], delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5, type: "spring" }}
    className="relative"
  >
    <motion.h3 className="text-sm font-bold text-blue-400 uppercase tracking-wider mb-5 flex items-center gap-2" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: delay + 0.1 }}>
      <span className="p-1.5 bg-blue-500/10 rounded-lg border border-blue-500/20">{icon}</span>
      {title}
    </motion.h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, i) => (
        <motion.span
          key={skill}
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: delay + i * 0.08 + 0.2, type: "spring", bounce: 0.4 }}
          whileHover={{ scale: 1.1, y: -3, backgroundColor: "rgba(59,130,246,0.15)", borderColor: "rgba(59,130,246,0.6)", boxShadow: "0 0 15px rgba(59,130,246,0.3)" }}
          className="px-4 py-2 bg-slate-900/80 border border-slate-800 text-slate-300 font-medium rounded-lg text-sm transition-all duration-300 cursor-default backdrop-blur-sm"
        >
          {skill}
        </motion.span>
      ))}
    </div>
  </motion.div>
);

export default PortfolioMockup;
