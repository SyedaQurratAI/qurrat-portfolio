import { Project } from '../constants/projects';

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'Physical AI & Humanoid Robotics',
    description: 'An exploration into Embodied AI, focusing on the integration of Large Language Models (LLMs) with robotics hardware like NVIDIA Jetson and ROS 2.',
    image: '/images/Physical_AI_&_Humanoid_Robotics.png',
    category: 'AI Solutions',
    tags: ['Next.js', 'Tailwind CSS', 'ROS 2'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_hackathon-artificialintelligence-fastapi-ugcPost-7407412903538135040-F4Sq'
    },
    details: 'This project serves as a comprehensive guide for bridging digital AI with physical hardware. Key features include:\n\n• **NVIDIA Ecosystem:** Utilizing Jetson Orin for edge computing.\n• **Interactive UI:** Developed custom elements for controlling robotic functions.\n• **Performance:** Optimized for fast data handling and real-time inference.'
  },
  {
    id: '2',
    title: 'Task Flow',
    description: 'A specialized web application developed during GIAIC Hackathon 0, focusing on high-performance UI/UX.',
    image: '/images/Task_flow.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS', 'TypeScript'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7443360210347364353/'
    },
    details: 'Hackathon 0 was a crucial milestone. This project involved:\n\n• **Milestone Based Development:** Completed all phases within strict deadlines.\n• **Responsive Design:** Pixel-perfect experience across all devices.\n• **State Management:** Handled complex UI states effectively.'
  },
  {
    id: '3',
    title: 'Hekto - Furniture website',
    description: 'A sophisticated Full-stack E-commerce platform for high-end fashion, featuring a modern shopping experience and seamless user journey (Work in Progress).',
    image: '/images/heckto_image.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS', 'GSAP Animations', 'Sanity', 'Full-stack'],
    links: {
      live: '#',
      linkedin: '#'
    },
    details: 'Hekto is a high-performance Full-stack Furniture website designed to provide a luxury shopping experience.\n\n• Current Status: The project is actively under development, focusing on robust backend architecture and smooth frontend interactions.\n• **Tech Stack:** Built using Next.js for the frontend, sanity for secure data management.\n• **Core Features:** Implementing a dynamic product catalog, user authentication, and a responsive shopping cart.\n• **Planned Integrations:** Future updates will include a secure payment gateway (Stripe), order tracking system, and an AI-powered size recommendation engine.\n• **Design Philosophy:** Minimalist and premium aesthetic tailored for a high-end fashion audience.'
  },
  {
    id: '4',
    title: 'Ibrahim - Premium Clothing Store',
    description: 'A sophisticated Full-stack E-commerce platform for high-end fashion, featuring a modern shopping experience and seamless user journey (Work in Progress).',
    image: '/images/Ibrahim_website.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'Full-stack'],
    links: {
      live: '#',
      linkedin: '#'
    },
    details: 'Ibrahim is a high-performance Full-stack clothing brand website designed to provide a luxury shopping experience.\n\n• **Current Status:** The project is actively under development, focusing on robust backend architecture and smooth frontend interactions.\n• **Tech Stack:** Built using Next.js for the frontend, FastAPI for the backend API, and PostgreSQL for secure data management.\n• **Core Features:** Implementing a dynamic product catalog, user authentication, and a responsive shopping cart.\n• **Planned Integrations:** Future updates will include a secure payment gateway (Stripe), order tracking system, and an AI-powered size recommendation engine.\n• **Design Philosophy:** Minimalist and premium aesthetic tailored for a high-end fashion audience.'
  },
  {
    id: '5',
    title: 'SQ Salon Website',
    description: 'A professional salon website featuring booking UI and service showcase built using Next.js.',
    image: '/images/salon.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_sqsalon-frontenddevelopment-webdesign-activity-7300488297066172416'
    },
    details: 'Elegant salon business platform with modern UI, service details, and a functional appointment booking interface.'
  },
  {
    id: '6',
    title: '3D Animated Portfolio',
    description: 'Immersive portfolio using GSAP and Three.js showcasing smooth transitions and motion.',
    image: '/images/3d_portfolio.png',
    category: 'Web Apps',
    tags: ['Next.js', 'GSAP', 'Three.js'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ali-jawwad-ameen-alam-governor-sindh-initiative-activity-7365811898585440258'
    },
    details: 'Features advanced animations and 3D elements for a unique user experience.'
  },
  {
    id: '7',
    title: 'Governor Sindh Clone',
    description: 'Responsive and pixel-perfect clone of the official Governor Sindh website.',
    image: '/images/Governor-Sindh.png',
    category: 'UI/UX Clones',
    tags: ['Next.js', 'Tailwind CSS'],
    links: {
      live: '#',
      linkedin: '#'
    },
    details: 'Demonstrates layout precision and optimized responsiveness using modern frontend techniques.'
  },
  {
    id: '8',
    title: 'Personal AI Assistant',
    description: 'Advanced virtual assistant Anna, designed to enhance AI-driven conversations and user interactions!',
    image: '/images/Anna.png',
    category: 'AI Solutions',
    tags: ['React', 'SpeechRecognition', 'Automation'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-virtualassistant-reactjs-activity-7298365289946083328'
    },
    details: 'A voice-activated assistant built with React. Anna provides animated, real-time smart responses to user queries.'
  },
  {
    id: '9',
    title: 'Hand Gesture Recognition',
    description: 'AI-powered gesture-controlled navigation system using OpenCV and Mediapipe.',
    image: '/images/hand_gesture.jpeg',
    category: 'AI Solutions',
    tags: ['Python', 'OpenCV', 'AI'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-machinelearning-computervision-activity-7304883155092561922'
    },
    details: 'Implemented a system that detects hand movements to enable hands-free interaction with websites.'
  },
  {
    id: '10',
    title: 'AI Chatbot (Python + OpenAI SDK + Chainlit)',
    description: 'An AI-powered conversational assistant built using Gemini Flash API, OpenAI SDK, and Chainlit for seamless interaction.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1470&q=80',
    category: 'AI Solutions',
    tags: ['Python', 'Chainlit', 'OpenAI SDK', 'Gemini API'],
    links: {
      live: '#',
      linkedin: 'https://www.linkedin.com/in/syeda-qurrat/'
    },
    details: 'Developed an AI Chatbot that interacts intelligently using the OpenAI SDK and Gemini API. Integrated Chainlit to provide a smooth conversational UI experience.'
  },
  {
    id: '11',
    title: 'Resume-builder',
    description: 'Responsive and pixel-perfect clone of the official Governor Sindh website.',
    image: '/images/resume-builder.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS'],
    links: {
      live: 'https://milestone-4-resume-builder.vercel.app/',
      linkedin: '#'
    },
    details: 'Dynamic Field Management: Easily add and remove form fields as needed. This functionality is perfect for applications requiring variable amounts of data input. Smooth Animations: Fields are displayed or hidden using a slide-down or slide-up effect, making the user interface more engaging and intuitive.'
  }
];
