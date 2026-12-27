import type { ImageMetadata } from 'astro';
import type { ProjectItem } from '../types/site';

import turboquantImg from '../assets/images/projects/turboquant.jpg';
import hermesImg from '../assets/images/projects/hermes.jpg';
import infiniteCanvasImg from '../assets/images/projects/infinite-canvas.jpg';
import kratosImg from '../assets/images/projects/kratos.jpg';
import raytracerImg from '../assets/images/projects/raytracer-icon.jpg';
import leapmetryImg from '../assets/images/projects/leapmetry-icon.jpg';
import waterlooworks2Img from '../assets/images/projects/ww.png';
import rtchessImg from '../assets/images/projects/rtchess.png';
import scrambledImg from '../assets/images/projects/scrambled.svg';
import goLinksImg from '../assets/images/projects/link.png';
import whizzitImg from '../assets/images/projects/whizzitLogoVertical.png';
import slackrImg from '../assets/images/projects/slackr.png';
import kaggleImg from '../assets/images/projects/kaggle.jpg';
import leetcodeImg from '../assets/images/projects/leetcode.png';

export const projectImages: Record<string, ImageMetadata> = {
  turboquant: turboquantImg,
  hermes: hermesImg,
  'infinite-canvas': infiniteCanvasImg,
  kratos: kratosImg,
  raytracer: raytracerImg,
  leapmetry: leapmetryImg,
  waterlooworks2: waterlooworks2Img,
  rtchess: rtchessImg,
  scrambled: scrambledImg,
  'go-links': goLinksImg,
  whizzit: whizzitImg,
  slackr: slackrImg,
  kaggle: kaggleImg,
  leetcode: leetcodeImg,
};

export const featuredProjects: ProjectItem[] = [
  {
    id: 'turboquant',
    title: 'TurboQuant',
    link: 'https://github.com/arora-aditya/turboquant',
    linkLabel: 'GitHub',
    description:
      'Apple Silicon MLX implementation of 3-bit KV-cache quantization (TurboQuant & Clifford RotorQuant, 5.12× compression) for long-context local LLM inference, plus a Rust/PyO3 prototype.',
    tags: ['Python', 'MLX', 'Quantization', 'Rust'],
    featured: true,
    imageKey: 'turboquant',
    imageAlt: '',
    year: '2026',
  },
  {
    id: 'hermes',
    title: 'Hermes',
    link: 'https://github.com/arora-aditya/hermes',
    linkLabel: 'GitHub',
    description:
      'Full-stack agentic RAG document workspace built for the Gemini 2.0/2.5 & OpenAI embeddings wave — combining PGVector multi-query retrieval, SSE tool-calling, and @-mention ltree/pg_trgm search.',
    tags: ['Next.js', 'FastAPI', 'PGVector', 'LangChain', 'Gemini'],
    featured: true,
    imageKey: 'hermes',
    imageAlt: '',
    year: 'Early 2025',
  },
  {
    id: 'infinite-canvas-dashboard',
    title: 'Infinite Canvas Dashboard',
    link: 'https://github.com/arora-aditya/infinite-canvas-dashboard',
    linkLabel: 'GitHub',
    description:
      'Generative UI experiment (GPT-4o & LangChain): natural-language prompts synthesize and iteratively refine sandboxed Dieter Rams–inspired widgets on a zoomable spatial canvas.',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'LangChain'],
    featured: true,
    imageKey: 'infinite-canvas',
    imageAlt: '',
    year: 'Early 2025',
  },
  {
    id: 'kratos',
    title: 'Kratos',
    link: 'https://github.com/arora-aditya/kratos',
    linkLabel: 'GitHub',
    secondaryLink: {
      label: 'Desktop App',
      href: 'https://github.com/arora-aditya/kratos-app',
    },
    description:
      'Local-first AI file organizer (DSPy 2.6 & GPT-4.1) pairing a FastAPI + SQLite directory-syncing backend with an Electron + Next.js desktop watcher for structured PDF summarization & sorting.',
    tags: ['Python', 'FastAPI', 'DSPy', 'Electron'],
    featured: true,
    imageKey: 'kratos',
    imageAlt: '',
    year: 'Mid 2025',
  },
  {
    id: 'raytracer',
    title: 'RayTracer',
    link: 'https://github.com/arora-aditya/just-another-ray-tracer',
    linkLabel: 'GitHub',
    description:
      'Path-traced renderer built from scratch in Rust with motion blur, anti-aliasing, positionable cameras, shaders, materials, and surface textures.',
    tags: ['Rust', 'Graphics', 'Shaders'],
    featured: true,
    imageKey: 'raytracer',
    imageAlt: '',
  },
  {
    id: 'leapmetry',
    title: 'LeapMetry',
    link: 'https://devpost.com/software/leapmetry-a9djbw',
    linkLabel: 'Devpost',
    description:
      'Real-time ASL-to-speech converter using Leap Motion, computer vision, and Azure TTS. Winner of the CANSOFCOM Data Challenge at Hack The North.',
    tags: ['Leap Motion', 'Computer Vision', 'Accessibility'],
    featured: true,
    imageKey: 'leapmetry',
    imageAlt: '',
    year: '2019',
  },
];

export const moreProjects: ProjectItem[] = [
  {
    id: 'waterlooworks2',
    title: 'WaterlooWorks 2.0',
    link: 'https://github.com/waterlooworksV2',
    linkLabel: 'GitHub',
    description:
      'Better searching and filtering of WaterlooWorks co-op jobs with a responsive React, Node.js, MongoDB, and ElasticSearch UI.',
    tags: ['React', 'Node.js', 'ElasticSearch'],
    featured: false,
    imageKey: 'waterlooworks2',
    imageAlt: 'WaterlooWorks2 logo',
  },
  {
    id: 'rtchess',
    title: 'RTChess',
    link: 'https://github.com/arora-aditya/RTChess',
    linkLabel: 'GitHub',
    description: 'Serverless chess and chat powered by WebRTC, deployed on Netlify.',
    tags: ['WebRTC', 'JavaScript', 'Netlify'],
    featured: false,
    imageKey: 'rtchess',
    imageAlt: 'RTChess logo',
  },
  {
    id: 'scrambled',
    title: 'Scrambled',
    link: 'https://github.com/arora-aditya/scrambled',
    linkLabel: 'GitHub',
    description:
      'Documents and webpages contained entirely within the URL using LZMA compression, deployed on Netlify.',
    tags: ['LZMA', 'JavaScript', 'Netlify'],
    featured: false,
    imageKey: 'scrambled',
    imageAlt: 'Scrambled logo',
  },
  {
    id: 'go-links',
    title: 'Go links',
    link: 'https://github.com/arora-aditya/go-links',
    linkLabel: 'GitHub',
    description: 'Custom go-links implementation built in Python with Alfred workflow integration.',
    tags: ['Python', 'Alfred', 'Productivity'],
    featured: false,
    imageKey: 'go-links',
    imageAlt: 'Go links icon',
  },
  {
    id: 'whizzit',
    title: 'whiZZit @ETHWaterloo',
    link: 'https://devpost.com/software/whizzit',
    linkLabel: 'Devpost',
    description: 'StackOverflow with cryptocurrency bounties, built at ETHWaterloo.',
    tags: ['Ethereum', 'Web3', 'Hackathon'],
    featured: false,
    imageKey: 'whizzit',
    imageAlt: 'whiZZit logo',
  },
  {
    id: 'slackr',
    title: 'Slackr',
    link: 'https://github.com/arora-aditya/slackr',
    linkLabel: 'GitHub',
    description: 'Command-line Slack clone built using sockets in Python.',
    tags: ['Python', 'Sockets', 'CLI'],
    featured: false,
    imageKey: 'slackr',
    imageAlt: 'Slackr logo',
  },
  {
    id: 'kaggle',
    title: 'Kaggle',
    link: 'https://github.com/arora-aditya/kaggle',
    linkLabel: 'GitHub',
    description:
      'Machine learning experiments and exploratory data analysis across public datasets.',
    tags: ['Python', 'Machine Learning', 'Data Analysis'],
    featured: false,
    imageKey: 'kaggle',
    imageAlt: 'Kaggle logo',
  },
  {
    id: 'leetcode',
    title: 'Leetcode',
    link: 'https://github.com/arora-aditya/leetcode',
    linkLabel: 'GitHub',
    description:
      'Not a project per se, but a collection of algorithm solutions that sharpen problem-solving skills.',
    tags: ['Algorithms', 'Data Structures'],
    featured: false,
    imageKey: 'leetcode',
    imageAlt: 'Leetcode logo',
  },
];
