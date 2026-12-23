<<<<<<< HEAD
import { SiLangchain, SiLanggraph, SiScikitlearn, SiHuggingface, SiGooglegemini } from 'react-icons/si'
import { LuBrainCircuit, LuLayers } from 'react-icons/lu'
import { TbVector } from 'react-icons/tb'
=======
>>>>>>> origin/main
import collegelogo from './assets/Education_logo/Csjmulogo.png';
import Schoollogo from './assets/Education_logo/Schoollogo.png';
import Schoolimg from './assets/Education_logo/Schoolimg.png';
import htmllogo from './assets/Skills_logo/html-5.png'
import csslogo from './assets/Skills_logo/css-3.png'
import jslogo from './assets/Skills_logo/developer.png'
import react from './assets/Skills_logo/react.png'
import node from './assets/Skills_logo/node.png'
import express from './assets/Skills_logo/express.png'
import rest from './assets/Skills_logo/rest.png'
import python from './assets/Skills_logo/python.png'
import mongo from './assets/Skills_logo/mongo.png'
import sql from './assets/Skills_logo/mysql.png'
import java from './assets/Skills_logo/java.png'
import cpp from './assets/Skills_logo/cpp.png'
import git from './assets/Skills_logo/git.png'
import vs from './assets/Skills_logo/vs.png'
import speakup from './assets/Skills_logo/speakup.png'
import heart from './assets/Skills_logo/heart.png'
import urban from './assets/Skills_logo/urban.png'
import qr from './assets/Skills_logo/qr.png'
<<<<<<< HEAD
import resume from './assets/Skills_logo/resume.png'
import infosys from './assets/Skills_logo/infosys.png'


export const SkillsInfo = [
=======


export const SkillsInfo=[
>>>>>>> origin/main
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmllogo },
      { name: 'CSS', logo: csslogo },
      { name: 'JavaScript', logo: jslogo },
<<<<<<< HEAD
      { name: 'React', logo: react },

=======
       { name: 'React', logo: react },
      
>>>>>>> origin/main
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: node },
      { name: 'Express.js', logo: express },
<<<<<<< HEAD
      { name: 'REST APIs', logo: rest },
=======
      { name: 'REST APIs', logo: rest},
>>>>>>> origin/main
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MongoDB', logo: mongo },
      { name: 'MySQL', logo: sql },
    ]
  },
  {
    title: 'Programming',
    skills: [
      { name: 'C++', logo: cpp },
      { name: 'Java', logo: java },
      { name: 'Python', logo: python },
    ]
  },
  {
<<<<<<< HEAD
    title: 'AI & ML',
    skills: [
      { name: 'Machine Learning', icon: LuBrainCircuit, color: '#34D399' },
      { name: 'LangChain', icon: SiLangchain, color: '#2CC295' },
      { name: 'LangGraph', icon: SiLanggraph, color: '#38BDF8' },
      { name: 'RAG', icon: LuLayers, color: '#F59E0B' },
      { name: 'ChromaDB', icon: TbVector, color: '#FF6446' },
      { name: 'Transformers', icon: SiHuggingface, color: '#FFD21E' },
      { name: 'Gemini AI', icon: SiGooglegemini, gradient: 'gemini' },
      { name: 'Scikit-learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'OpenCV', customLogo: 'opencv' },
    ]
  },
  {
=======
>>>>>>> origin/main
    title: 'Tools',
    skills: [
      { name: 'Git & GitHub', logo: git },
      { name: 'VS Code', logo: vs },
    ]
  },
<<<<<<< HEAD

];


export const EducationInfo = [
  {
    id: 0,
    img: collegelogo,
    school: "Chhatrapati Shahu Ji Maharaj University",
    date: "JULY 2023 - MAY 2027",
    grade: "CGPA 8.51/10",
    status: "Pursuing",
    desc: "As a B.Tech Computer Science student at CSJM University, Kanpur, I am actively developing my expertise in key areas such as full-stack development, machine learning fundamentals, and problem-solving with efficient algorithms.",
    degree: "Bachelor of Technology - Btech",
  },
  {
    id: 1,
    img: Schoollogo,
    school: "	GYANSTHALI HIGH SCHOOL",
    date: "APRIL 2021 - MARCH 2022",
    grade: "87%",
    status: "Completed",
    desc: "At Gyanasthali High School in Patna, I successfully finished my Senior Secondary education (Class XII) under the Central Board of Secondary Education (CBSE). My pursuit of the standard science curriculum gave me a solid foundation in analysis and quantitative methods.",
    degree: "Higher Secondary Examination (Class XII)",
  },
  {
    id: 2,
    img: Schoolimg,
    school: "A.S.PATNA CENTRAL SCHOOL",
    date: "APRIL 2019 - MARCH 2020",
    grade: "90%",
    status: "Completed",
    desc: "I finished my secondary education (Class X) at Patna Central School under the Central Board of Secondary Education (CBSE), laying a solid academic foundation in my early years.",
    degree: " Secondary Examination (Class X)",
  }
];

export const projects = [
  {
    id: 1,
    title: "AI-Powered Resume Builder",
    description: "Developed and deployed an AI-powered Resume Builder using the MERN stack, featuring JWT-based authentication, RESTful APIs, CRUD operations, and real-time resume previews. Integrated Google Gemini AI to generate and enhance professional summaries and work experience descriptions, helping users create ATS-friendly resumes. Also implemented dynamic resume sharing through unique public URLs that automatically reflect updates made to the resume.",
    image: resume,
    tags: ["HTML", "CSS", "JS", "MERN", "Gemini AI", "ImageKit", "JWT"],
    github: "https://github.com/Kishankoundinya/Resume-Builder",
    webapp: "https://resume-builder-inky-gamma.vercel.app/",
  },
  {
    id: 0,
    title: "Multi -Agent AI Financial Research System",
    description: "During my Infosys Springboard AI Internship, I worked on developing an AI-powered financial research system using multiple specialized agents. The project involved document processing, financial metric extraction, red-flag detection, company comparison, research-based Q&A, and automated report generation. I gained practical experience with Machine Learning, Transformers, Retrieval-Augmented Generation (RAG), vector databases, and multi-agent orchestration to generate reliable, source-grounded financial insights.",
    image: infosys,
    tags: ["Python", "LangChain", "Transformers", "RAG", "Sentence Transformers", "ChromaDB", "PyMuPDF", "Multi-Agent Systems"],
    github: "https://github.com/Kishankoundinya/multimodalagent",
    webapp: "",
  },
  {
    id: 2,
    title: "SpeakUp – Social Media Platform",
    description:
      "SpeakUp 📢 – Secure Social Media Web Application Designed and developed a full-stack social media platform enabling users to express their thoughts through posts. Implemented robust user authentication using JWT tokens, bcrypt for password encryption, and cookie-based session handling to ensure data security and user privacy. Built scalable RESTful APIs to handle user and post operations efficiently.",
    image: speakup,
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT", "bcrypt", "Cookie-Parser", "RESTful APIs"],
    github: "https://github.com/Kishankoundinya/SpeakUp",
    webapp: "https://speakup-n7lm.onrender.com/",
  },
  {
    id: 3,
    title: "Heart Stroke Prediction System",
    description:
      "Built a Machine Learning-based 🫀 Heart Stroke Prediction System using the K-Nearest Neighbors (KNN) algorithm.This model analyzes health parameters such as age, blood pressure, cholesterol, and heart rate to predict the risk of heart disease. With proper scaling and preprocessing, it provides accurate results, outputting 0 (No Risk) or 1 (High Risk).This project highlights how AI and Data Science can play a vital role in healthcare 🩺 by enabling early risk detection and supporting better clinical decisions.",
    image: heart,
    tags: ["Python", "Machine-learning"],
    github: "https://github.com/Kishankoundinya/Heart-disease-prediction",
    webapp: "https://lnkd.in/gABseuWF",
  },
  {
    id: 4,
    title: "Urban Bites",
    description: "Urban Bites is a simple single-page project made with HTML, CSS, and JavaScript. It displays a menu where users can select items, and the total price updates automatically.This project helped me learn and practice HTML, CSS, and JavaScript.",
    image: urban,
    tags: ["HTML", "CSS", "JS"],
    github: "https://github.com/Kishankoundinya/restaurant-web",
    webapp: "https://kishankoundinya.github.io/restaurant-web/",
  },
  {
    id: 5,
    title: "QR Code Generator",
    description: "A sleek, browser-based tool built with HTML, CSS, and JavaScript that instantly generates QR codes for URLs, text, contact info, and more. Simple, fast, and completely client-side — no data leaves your browser.",
    image: qr,
    tags: ["HTML", "CSS", "JS"],
    github: "https://github.com/Kishankoundinya/QRGENERATOR",
    webapp: "https://kishankoundinya.github.io/QRGENERATOR/",
  },

=======
  
];


export const EducationInfo=[
    {
      id: 0,
      img: collegelogo,
      school: "Chhatrapati Shahu Ji Maharaj University",
      date: "JULY 2023 - MAY 2027",
      grade: "CGPA 8.51/10",
      status: "Pursuing",
      desc: "As a B.Tech Computer Science student at CSJM University, Kanpur, I am actively developing my expertise in key areas such as full-stack development, machine learning fundamentals, and problem-solving with efficient algorithms.",
      degree: "Bachelor of Technology - Btech",
    },
    {
      id: 1,
      img: Schoollogo,
      school: "	GYANSTHALI HIGH SCHOOL",
      date: "APRIL 2021 - MARCH 2022",
      grade: "87%",
      status: "Completed",
      desc: "At Gyanasthali High School in Patna, I successfully finished my Senior Secondary education (Class XII) under the Central Board of Secondary Education (CBSE). My pursuit of the standard science curriculum gave me a solid foundation in analysis and quantitative methods.",
      degree: "Higher Secondary Examination (Class XII)",
    },
    {
      id: 2,
      img: Schoolimg,
      school: "A.S.PATNA CENTRAL SCHOOL",
      date: "APRIL 2019 - MARCH 2020",
      grade: "90%",
      status: "Completed",
      desc: "I finished my secondary education (Class X) at Patna Central School under the Central Board of Secondary Education (CBSE), laying a solid academic foundation in my early years.",
      degree: " Secondary Examination (Class X)",
    }
];

 export const projects = [
    {
      id: 0,
      title: "SpeakUp – Social Media Platform",
      description:
      "SpeakUp 📢 – Secure Social Media Web Application Designed and developed a full-stack social media platform enabling users to express their thoughts through posts. Implemented robust user authentication using JWT tokens, bcrypt for password encryption, and cookie-based session handling to ensure data security and user privacy. Built scalable RESTful APIs to handle user and post operations efficiently.",
      image: speakup,
      tags: ["HTML", "CSS", "JavaScript","Node.js","Express.js","MongoDB","JWT","bcrypt","Cookie-Parser","RESTful APIs"],
      github: "https://github.com/Kishankoundinya/SpeakUp",
      webapp: "https://speakup-n7lm.onrender.com/",
    },
    {
      id: 1,
      title: "Heart Stroke Prediction System",
      description:
      "Built a Machine Learning-based 🫀 Heart Stroke Prediction System using the K-Nearest Neighbors (KNN) algorithm.This model analyzes health parameters such as age, blood pressure, cholesterol, and heart rate to predict the risk of heart disease. With proper scaling and preprocessing, it provides accurate results, outputting 0 (No Risk) or 1 (High Risk).This project highlights how AI and Data Science can play a vital role in healthcare 🩺 by enabling early risk detection and supporting better clinical decisions.",
      image: heart,
      tags: ["Python","Machine-learning"],
      github: "https://github.com/Kishankoundinya/Heart-disease-prediction",
      webapp: "https://lnkd.in/gABseuWF",
    },
    {
      id: 2,
      title: "Urban Bites",
      description:"Urban Bites is a simple single-page project made with HTML, CSS, and JavaScript. It displays a menu where users can select items, and the total price updates automatically.This project helped me learn and practice HTML, CSS, and JavaScript.",
      image: urban,
      tags: ["HTML","CSS","JS"],
      github: "https://github.com/Kishankoundinya/restaurant-web",
      webapp: "https://kishankoundinya.github.io/restaurant-web/",
    },
     {
      id: 3,
      title: "QR Code Generator",
      description:"A sleek, browser-based tool built with HTML, CSS, and JavaScript that instantly generates QR codes for URLs, text, contact info, and more. Simple, fast, and completely client-side — no data leaves your browser.",
      image: qr,
      tags: ["HTML","CSS","JS"],
      github: "https://github.com/Kishankoundinya/QRGENERATOR",
      webapp: "https://kishankoundinya.github.io/QRGENERATOR/",
    },
>>>>>>> origin/main
];