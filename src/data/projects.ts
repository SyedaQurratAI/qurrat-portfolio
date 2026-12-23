import { Project } from '../constants/projects';

export const PROJECTS_DATA: Project[] = [
  {
    id: '1',
    title: 'BeautyCare Marketplace',
    description: 'A live beauty marketplace where I work on fixes, security, search visibility and the mobile app side.',
    image: 'https://beautycare.net.pk/og-image.jpg',
    category: 'Client Work',
    tags: ['Next.js', 'PHP', 'cPanel', 'Capacitor'],
    links: {
      live: 'https://beautycare.net.pk'
    },
    details: 'BeautyCare is a live marketplace for beauty products and services. My work there includes fixing bugs, checking security, improving search visibility and helping with the mobile app. It is real client work on a site that people use every day, so every change has to be careful and well tested.'
  },
  {
    id: '2',
    title: 'Rida Vohra Shopify Store',
    description: 'Theme work, custom sections and product setup for the Rida Vohra Shopify store.',
    image: 'https://ridavohra.com/cdn/shop/files/1.jpg?v=1792608802&width=1200',
    category: 'Client Work',
    tags: ['Shopify', 'Liquid', 'Theme Design'],
    links: {
      live: 'https://ridavohra.com/'
    },
    details: 'I worked on the Rida Vohra Shopify store for a paying client. The work included theme changes, custom Liquid sections, product setup and planning how payments should work. The goal was a store that looks good and is easy for the client to manage.'
  },
  {
    id: '3',
    title: 'Email and LinkedIn Monitoring Agent',
    description: 'An agent that watches email and LinkedIn and sends WhatsApp alerts when something important comes in.',
    image: '/images/monitoring-agent.svg',
    category: 'AI Solutions',
    tags: ['Python', 'AI Agent', 'WhatsApp'],
    links: {},
    details: 'Checking email and LinkedIn again and again wastes time. This agent watches both, picks out the updates that matter and sends a WhatsApp alert. It is a simple idea, but it saves real time every day.'
  },
  {
    id: '4',
    title: 'AI Proposal Generator',
    description: 'A tool I am building to help freelancers write clear project proposals faster.',
    image: '/images/proposal-generator.svg',
    category: 'AI Solutions',
    tags: ['Next.js', 'LLM API', 'TypeScript'],
    links: {},
    details: 'Writing proposals takes time, and most of them follow the same shape. I am building this tool with Next.js and an LLM API so a freelancer can start from a good draft instead of a blank page. It is still in progress.'
  },
  {
    id: '5',
    title: 'Physical AI and Humanoid Robotics',
    description: 'A learning project about how language models can work with real robots and edge devices.',
    image: '/images/Physical_AI_&_Humanoid_Robotics.png',
    category: 'AI Solutions',
    tags: ['Next.js', 'Tailwind CSS', 'ROS 2'],
    links: {
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_hackathon-artificialintelligence-fastapi-ugcPost-7407412903538135040-F4Sq'
    },
    details: 'This project helped me learn how AI moves from a screen into the real world. I explored how language models can connect with robotics hardware like NVIDIA Jetson and ROS 2, and how the interface should feel for the person using it.'
  },
  {
    id: '6',
    title: 'SQ Salon Website',
    description: 'A salon website with services, booking screens and a clean look that works well on phones.',
    image: '/images/salon.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS'],
    links: {
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_sqsalon-frontenddevelopment-webdesign-activity-7300488297066172416'
    },
    details: 'A simple and elegant website for a salon. It shows services clearly and includes booking screens that are easy to use on a phone.'
  },
  {
    id: '7',
    title: 'Personal AI Assistant',
    description: 'A voice assistant called Anna that listens and replies in a friendly way.',
    image: '/images/Anna.png',
    category: 'AI Solutions',
    tags: ['React', 'Speech', 'Automation'],
    links: {
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-virtualassistant-reactjs-activity-7298365289946083328'
    },
    details: 'Anna is a voice assistant built with React. She listens to spoken questions and replies with animated, real time responses. Building her taught me a lot about voice interfaces.'
  },
  {
    id: '8',
    title: 'Hand Gesture Recognition',
    description: 'A Python project that reads hand movements so a person can control a screen without touching it.',
    image: '/images/hand_gesture.jpeg',
    category: 'AI Solutions',
    tags: ['Python', 'OpenCV', 'AI'],
    links: {
      linkedin: 'https://www.linkedin.com/posts/syeda-qurrat-ul-ain-190992345_ai-machinelearning-computervision-activity-7304883155092561922'
    },
    details: 'This project uses OpenCV and Mediapipe to follow hand movements. It lets a person interact with a website through gestures instead of a mouse or touch.'
  },
  {
    id: '9',
    title: 'Resume Builder',
    description: 'A simple tool where people can add, remove and edit resume sections with smooth animations.',
    image: '/images/resume-builder.png',
    category: 'Web Apps',
    tags: ['Next.js', 'Tailwind CSS'],
    links: {
      live: 'https://milestone-4-resume-builder.vercel.app/'
    },
    details: 'This resume builder lets people add and remove sections as they need. Fields open and close with smooth animations, so the form stays simple even when the resume grows.'
  }
];
