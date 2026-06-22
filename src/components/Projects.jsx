import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Folder, FolderOpen, File, Layers, Code, Sparkles, Server } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { getTechLogo } from '../utils/techLogos';

const projectsData = [
  {
    id: 'fake-review',
    title: 'Fake Review Opinion Spam Detection System',
    repoUrl: 'https://github.com/Sh4rn/Fake-Review-opinion-Spam-Detection-System',
    desc: 'Built an NLP-based machine learning system to detect fake online reviews using reviewer behavior analysis and text classification techniques.',
    techs: ['Python', 'Machine Learning', 'NLP', 'Scikit-Learn', 'Pandas'],
    features: [
      'Spam review detection using classification models',
      'Text classification using TF-IDF feature extraction',
      'Reviewer behavior analysis mapping database statistics',
      'End-to-end Machine Learning pipeline from CSV to prediction'
    ],
    structure: {
      name: 'Fake-review-Opinion-Spam-detection-System',
      type: 'folder',
      children: [
        { name: 'main.py', type: 'file' },
        { name: 'auth.py', type: 'file' },
        { name: 'review_engine.py', type: 'file' },
        { name: 'database.py', type: 'file' },
        { name: 'models.py', type: 'file' },
        { name: 'data_loader.py', type: 'file' },
        { name: 'admin_dashboard.py', type: 'file' },
        { name: 'user_dashboard.py', type: 'file' },
        { name: 'fake_review_model.pkl', type: 'file' },
        { name: 'vectorizer.pkl', type: 'file' },
        { name: 'reviews.csv', type: 'file' },
        { name: 'requirements.txt', type: 'file' }
      ]
    }
  },
  {
    id: 'hostel-mgmt',
    title: 'Hostel Management System',
    repoUrl: 'https://github.com/Sh4rn/Hostel-Management-System',
    desc: 'Developed a database-driven application for student record management, room allocation, daily attendance reporting, and hostel administration.',
    techs: ['Java', 'OOP', 'Swing UI', 'SQLite', 'File Handling'],
    features: [
      'Detailed Student profiles and record maintenance',
      'Interactive room allocation mapping algorithms',
      'Warden administration dashboard with daily logs',
      'Leave requests approval and complaints portal'
    ],
    structure: {
      name: 'Hostel-Management-System---Console-based',
      type: 'folder',
      children: [
        {
          name: 'src/hostel',
          type: 'folder',
          children: [
            { name: 'HostelManagementSystem.java', type: 'file' },
            {
              name: 'gui',
              type: 'folder',
              children: [
                { name: 'MainFrame.java', type: 'file' },
                { name: 'AddStudentPanel.java', type: 'file' },
                { name: 'RaiseComplaintPanel.java', type: 'file' },
                { name: 'RequestLeavePanel.java', type: 'file' },
                { name: 'CheckLeaveStatusPanel.java', type: 'file' }
              ]
            },
            {
              name: 'models',
              type: 'folder',
              children: [
                { name: 'Student.java', type: 'file' },
                { name: 'Attendance.java', type: 'file' },
                { name: 'LeaveRequest.java', type: 'file' },
                { name: 'Complaint.java', type: 'file' }
              ]
            },
            {
              name: 'data',
              type: 'folder',
              children: [
                { name: 'DatabaseManager.java', type: 'file' },
                { name: 'DataManager.java', type: 'file' }
              ]
            }
          ]
        },
        {
          name: 'lib',
          type: 'folder',
          children: [
            { name: 'sqlite-jdbc-3.42.0.0.jar', type: 'file' },
            { name: 'mysql-connector-j-9.5.0.jar', type: 'file' }
          ]
        }
      ]
    }
  },
  {
    id: 'calorie-tracker',
    title: 'Calorie Tracker',
    repoUrl: 'https://github.com/Sh4rn/nonformal-Calorie-Tracker',
    desc: 'Developed a health and calorie tracking application for monitoring daily nutritional intake and personal fitness goals.',
    techs: ['React', 'JavaScript', 'Node.js', 'MongoDB', 'Flutter'],
    features: [
      'Calorie intake logs and food item classification',
      'Dynamic nutrient dashboard & progress graphs',
      'Personalized weight and calorie goal monitoring',
      'Multi-platform mobile compatibility powered by Flutter/React'
    ],
    structure: {
      name: 'nonformal-Calorie-Tracker',
      type: 'folder',
      children: [
        { name: 'pubspec.yaml', type: 'file' },
        { name: 'pubspec.lock', type: 'file' },
        { name: 'firebase.json', type: 'file' },
        { name: 'README.md', type: 'file' },
        { name: 'NON FORMAL FLUTTER.docx', type: 'file' }
      ]
    }
  },
  {
    id: 'silent-zone',
    title: 'Silent Zone Maintenance System',
    repoUrl: '',
    desc: 'Developed a database-driven application for monitoring and managing urban silence zones near hospitals and schools with efficient spatial data handling.',
    techs: ['Database Systems', 'Web Development', 'SQL', 'Node.js'],
    features: [
      'Urban silence zone tracking and classification',
      'Administrative alert controls and dashboard',
      'Efficient SQLite query indexing for high-speed retrieval',
      'Sensor log ingestion and decibel metrics monitoring'
    ],
    structure: {
      name: 'Silent-Zone-Maintenance-System',
      type: 'folder',
      children: [
        {
          name: 'src',
          type: 'folder',
          children: [
            { name: 'app.js', type: 'file' },
            {
              name: 'db',
              type: 'folder',
              children: [
                { name: 'schema.sql', type: 'file' },
                { name: 'connection.js', type: 'file' }
              ]
            },
            {
              name: 'routes',
              type: 'folder',
              children: [
                { name: 'zoneRoutes.js', type: 'file' },
                { name: 'adminRoutes.js', type: 'file' }
              ]
            },
            {
              name: 'controllers',
              type: 'folder',
              children: [
                { name: 'zoneController.js', type: 'file' },
                { name: 'adminController.js', type: 'file' }
              ]
            }
          ]
        },
        { name: 'package.json', type: 'file' }
      ]
    }
  }
];

// Recursive Folder Tree Component
function TreeNode({ node, depth = 0 }) {
  const [isOpen, setIsOpen] = useState(true);
  const isFolder = node.type === 'folder' || node.children !== undefined;

  const toggleOpen = () => {
    if (isFolder) setIsOpen(!isOpen);
  };

  return (
    <div className="font-mono text-xs text-slate-300">
      <div
        onClick={toggleOpen}
        className={`flex items-center space-x-2 py-1.5 px-2 rounded hover:bg-primary-400/10 cursor-pointer select-none transition-colors ${
          isFolder ? 'font-semibold text-slate-200' : 'text-slate-400'
        }`}
        style={{ paddingLeft: `${depth * 16 + 8}px` }}
      >
        {isFolder ? (
          isOpen ? (
            <FolderOpen size={14} className="text-primary-400 shrink-0 drop-shadow-[0_0_4px_rgba(0,240,255,0.6)]" />
          ) : (
            <Folder size={14} className="text-primary-400/80 shrink-0" />
          )
        ) : (
          <File size={14} className="text-slate-500 shrink-0" />
        )}
        <span>{node.name}</span>
      </div>

      {isFolder && isOpen && (
        <div>
          {node.children.map((child, idx) => (
            <TreeNode key={idx} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  const [activeTabs, setActiveTabs] = useState(
    projectsData.reduce((acc, proj) => ({ ...acc, [proj.id]: 'overview' }), {})
  );

  const changeTab = (projectId, tab) => {
    setActiveTabs((prev) => ({ ...prev, [projectId]: tab }));
  };

  return (
    <section id="projects" className="relative py-20 overflow-hidden">
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-radial from-secondary-400/10 to-transparent blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <h2 className="text-xs uppercase font-mono tracking-widest text-primary-400 font-semibold">
            Work
          </h2>
          <h3 className="text-3xl sm:text-4xl font-display font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.15)]">
            Featured Projects
          </h3>
          <p className="text-sm text-slate-400 font-mono">
            // A showcase of applications I have designed and deployed, featuring full folder structures.
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-primary-400 to-secondary-400 mx-auto rounded-full shadow-[0_0_8px_#00f0ff]" />
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectsData.map((project) => {
            const currentTab = activeTabs[project.id] || 'overview';
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5 }}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: '0 0 35px rgba(0, 240, 255, 0.3)',
                  borderColor: 'rgba(0, 240, 255, 0.7)'
                }}
                className="group glass-card rounded-xl border border-primary-400/25 bg-dark-900/80 p-6 flex flex-col justify-between overflow-hidden relative shadow-[0_0_15px_rgba(0,0,0,0.4)]"
              >
                {/* Visual grid overlay for skyscraper aesthetic */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,240,255,0.03)_50%)] bg-[length:100%_4px] pointer-events-none" />

                {/* Building Tower Windows Panel on the Right */}
                <div className="absolute right-4 top-4 flex flex-col gap-1 pointer-events-none opacity-30 group-hover:opacity-100 transition-opacity duration-300">
                  {Array.from({ length: 6 }).map((_, r) => (
                    <div key={r} className="flex gap-1">
                      {Array.from({ length: 3 }).map((_, c) => (
                        <div 
                          key={c} 
                          className="w-1.5 h-2 rounded-xs bg-slate-800 group-hover:bg-[#00f0ff] group-hover:shadow-[0_0_4px_#00f0ff] transition-all duration-300"
                          style={{ transitionDelay: `${(r + c) * 40}ms` }}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <div className="relative z-10 pr-12">
                  {/* Card Title & GitHub link */}
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h4 className="text-xl font-bold text-white group-hover:text-primary-300 transition-colors font-mono">
                      {project.title}
                    </h4>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-dark-950 border border-primary-400/35 hover:border-primary-400 text-primary-400 hover:text-white transition-all shadow-[0_0_10px_rgba(0,240,255,0.2)]"
                        title="View GitHub Repository"
                      >
                        <FaGithub size={18} />
                      </a>
                    )}
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techs.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-dark-950/80 border border-primary-400/20 text-[11px] font-mono font-medium text-slate-300 shadow-[0_0_6px_rgba(0,0,0,0.2)]"
                      >
                        {getTechLogo(tech, 11)}
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  {/* Tabs Selector */}
                  <div className="flex border-b border-primary-400/20 mb-4 font-mono">
                    <button
                      onClick={() => changeTab(project.id, 'overview')}
                      className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition-all ${
                        currentTab === 'overview'
                          ? 'border-primary-400 text-primary-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Layers size={13} />
                      <span>Overview</span>
                    </button>
                    <button
                      onClick={() => changeTab(project.id, 'features')}
                      className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition-all ${
                        currentTab === 'features'
                          ? 'border-primary-400 text-primary-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Sparkles size={13} />
                      <span>Key Features</span>
                    </button>
                    <button
                      onClick={() => changeTab(project.id, 'structure')}
                      className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border-b-2 transition-all ${
                        currentTab === 'structure'
                          ? 'border-primary-400 text-primary-400 drop-shadow-[0_0_8px_rgba(0,240,255,0.4)]'
                          : 'border-transparent text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Code size={13} />
                      <span>Repo Structure</span>
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="min-h-[180px] py-2">
                    <AnimatePresence mode="wait">
                      {currentTab === 'overview' && (
                        <motion.div
                          key="overview"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <p className="text-sm text-slate-400 leading-relaxed font-sans">
                            {project.desc}
                          </p>
                        </motion.div>
                      )}

                      {currentTab === 'features' && (
                        <motion.div
                          key="features"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ul className="space-y-2">
                            {project.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-400 font-mono">
                                <span className="text-primary-400 mr-2 font-bold select-none">&gt;</span>
                                <span>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}

                      {currentTab === 'structure' && (
                        <motion.div
                          key="structure"
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="max-h-[220px] overflow-y-auto bg-dark-950/90 rounded-lg p-3 border border-primary-400/20 shadow-[inset_0_0_12px_rgba(0,240,255,0.05)]"
                        >
                          <TreeNode node={project.structure} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
