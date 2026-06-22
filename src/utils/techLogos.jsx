import React from 'react';
import { 
  SiPython, SiC, SiCplusplus, 
  SiHtml5, SiCss, SiJavascript, SiReact, 
  SiNodedotjs, SiExpress, SiFastapi, 
  SiMongodb, SiMysql, SiPostgresql, 
  SiGit, SiGithub, 
  SiPostman, SiScikitlearn, SiPandas,
  SiFlutter, SiAnaconda
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbBrandVscode } from 'react-icons/tb';
import { Code2, Database, Brain, Layers, Settings, HelpCircle, Server } from 'lucide-react';

export function getTechLogo(name, size = 14) {
  const normName = name.toLowerCase().trim();
  
  // Languages
  if (normName === 'java') return <FaJava size={size} className="text-primary-400" />;
  if (normName === 'python') return <SiPython size={size} className="text-primary-400" />;
  if (normName === 'c') return <SiC size={size} className="text-primary-400" />;
  if (normName === 'c++') return <SiCplusplus size={size} className="text-primary-400" />;
  
  // Frontend
  if (normName === 'html') return <SiHtml5 size={size} className="text-secondary-300" />;
  if (normName === 'css') return <SiCss size={size} className="text-secondary-300" />;
  if (normName === 'javascript') return <SiJavascript size={size} className="text-secondary-300" />;
  if (normName === 'react.js' || normName === 'react') return <SiReact size={size} className="text-secondary-300" />;
  
  // Backend
  if (normName === 'node.js') return <SiNodedotjs size={size} className="text-primary-400" />;
  if (normName === 'express.js') return <SiExpress size={size} className="text-secondary-300" />;
  if (normName === 'fastapi') return <SiFastapi size={size} className="text-primary-400" />;
  if (normName === 'rest apis' || normName === 'rest api development') return <SiPostman size={size} className="text-secondary-300" />;
  
  // Databases
  if (normName === 'mongodb') return <SiMongodb size={size} className="text-primary-400" />;
  if (normName === 'mysql') return <SiMysql size={size} className="text-secondary-300" />;
  if (normName === 'sql') return <SiPostgresql size={size} className="text-secondary-300" />;
  if (normName === 'database management') return <Database size={size} className="text-primary-400" />;
  if (normName === 'database systems') return <Server size={size} className="text-secondary-300" />;
  
  // Tools
  if (normName === 'git') return <SiGit size={size} className="text-primary-400" />;
  if (normName === 'github') return <SiGithub size={size} className="text-white" />;
  if (normName === 'vs code') return <TbBrandVscode size={size} className="text-secondary-300" />;
  
  // Projects Extra Tech
  if (normName === 'flutter') return <SiFlutter size={size} className="text-secondary-300" />;
  if (normName === 'scikit-learn') return <SiScikitlearn size={size} className="text-primary-400" />;
  if (normName === 'pandas') return <SiPandas size={size} className="text-primary-400" />;
  if (normName === 'machine learning') return <SiAnaconda size={size} className="text-primary-400" />;
  if (normName === 'nlp') return <Brain size={size} className="text-secondary-300" />;
  if (normName === 'swing ui' || normName === 'oop') return <Code2 size={size} className="text-primary-400" />;
  if (normName === 'sqlite' || normName === 'file handling') return <Database size={size} className="text-secondary-300" />;
  if (normName === 'web development') return <Layers size={size} className="text-secondary-300" />;

  // Concepts
  if (normName === 'data structures') return <Layers size={size} className="text-primary-400" />;
  if (normName === 'algorithms') return <Settings size={size} className="text-primary-400" />;
  if (normName === 'problem solving') return <HelpCircle size={size} className="text-primary-400" />;
  
  return <Code2 size={size} className="text-slate-400" />;
}
