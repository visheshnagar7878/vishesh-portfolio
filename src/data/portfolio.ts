export interface Project {
    title: string;
    category: 'Mobile App' | 'Client Website' | 'Web App';
    agency?: string;
    year?: string;
    description: string;
    highlights: string[];
    tech: string[];
    github?: string;
    link?: string;
    color: string;
}

export interface EducationItem {
    year: string;
    degree: string;
    institution: string;
    semester?: string;
    focus?: string;
    score?: string;
}

export interface Certification {
    name: string;
    issuer: string;
    date: string;
    image: string;
    pdf?: string;
}

export interface SkillCategory {
    title: string;
    badge: string;
    skills: { name: string; level: number }[];
}

export interface BlogPost {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    readTime: string;
    tags: string[];
    content: string[];
}

export const portfolioData = {
    profile: {
        name: 'Vishesh Nagar',
        role: 'Web Developer, App Developer & Web Designer',
        location: 'Talwandi, Kota, Rajasthan, India',
        phone: '+91 7878314215',
        whatsappNumber: '917878314215',
        email: 'visheshnagar893@gmail.com',
        website: 'https://visheshportfolio-murex.vercel.app/',
        organization: {
            name: 'WebCrafters',
            url: 'https://webcrafters.tevoit.in/',
            role: 'Developer & Designer',
        },
        agency: {
            name: 'Executive Plans',
            role: 'Web & Digital Solutions',
        },
        university: {
            name: 'University of Kota (UOK)',
            course: 'Integrated Master of Computer Applications (IMCA)',
            semester: '3rd Semester',
        },
        languages: ['Hindi', 'English'],
        socials: {
            instagram: 'https://www.instagram.com/__sonu_nagar305/',
            linkedin: 'https://www.linkedin.com/in/vishesh-nagar-1320361a2',
            github: 'https://github.com/Vishesh-Nagar',
        },
    },

    projects: [
        {
            title: 'Krishna Sheeshmahal',
            category: 'Client Website',
            agency: 'Executive Plans',
            year: '2026',
            description:
                'Luxury heritage & hospitality web experience crafted under Executive Plans, combining editorial typography, rich visual storytelling, and seamless mobile booking inquiries.',
            highlights: [
                'Designed and engineered under Executive Plans agency',
                'Responsive editorial layout with fluid cross-device animations',
                'SEO-structured architecture for regional & hospitality search',
            ],
            tech: ['Next.js', 'UI/UX Design', 'Responsive Web', 'SEO'],
            link: 'https://www.krishnasheeshmahal.in/',
            color: 'from-amber-400 to-yellow-600',
        },
        {
            title: 'Shree Kalyan Hospital',
            category: 'Client Website',
            agency: 'WebCrafters & Executive Plans',
            year: '2025',
            description:
                'Healthcare web platform for Shree Kalyan Hospital in Kota, featuring structured medical departments, specialist profiles, and mobile-first patient accessibility.',
            highlights: [
                'Responsive multi-device layout for mobile, tablet, and desktop',
                'Local SEO architecture for Kota healthcare search visibility',
                'Fast-loading UI with clear appointment & contact pathways',
            ],
            tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'SEO'],
            link: 'https://www.shreekalyaanhospital.com/',
            color: 'from-emerald-500 to-teal-600',
        },
        {
            title: 'Aryan Heights',
            category: 'Client Website',
            agency: 'WebCrafters & Executive Plans',
            year: '2025',
            description:
                'Modern real-estate and residential showcase website for Aryan Heights, presenting architectural highlights, amenities, and direct client inquiry flows.',
            highlights: [
                'High-contrast modern visual layout with smooth scroll animations',
                'Mobile-compatible gallery and property overview sections',
                'Direct WhatsApp & contact integration for lead generation',
            ],
            tech: ['Web Design', 'Frontend Architecture', 'JavaScript', 'SEO'],
            link: 'https://www.aryanheights.in/',
            color: 'from-pink-500 to-rose-600',
        },
        {
            title: 'Bhavya Computer Classes',
            category: 'Client Website',
            agency: 'WebCrafters',
            year: '2025',
            description:
                'Educational institute web platform built for Bhavya Computer Classes to showcase technical courses, batches, and student enrollment channels online.',
            highlights: [
                'Clean course showcase and student-friendly navigation',
                'Optimized for local search and fast mobile loading',
                'Interactive inquiry and contact integration',
            ],
            tech: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design'],
            link: 'https://www.bhavyacomputerclasses.com/',
            color: 'from-blue-500 to-indigo-600',
        },
        {
            title: 'Aapno College — Community App',
            category: 'Mobile App',
            year: '2025',
            description:
                'Student-focused college connection and community mobile application designed to help students connect, interact, and access campus-related features seamlessly.',
            highlights: [
                'Built cross-platform mobile architecture using Flutter & Dart',
                'Integrated Firebase authentication & real-time community feeds',
                'Crafted intuitive student-first UI/UX for daily campus engagement',
            ],
            tech: ['Flutter', 'Dart', 'Firebase', 'Mobile UI/UX'],
            github: 'https://github.com/Vishesh-Nagar',
            color: 'from-cyan-500 to-blue-600',
        },
        {
            title: 'Taskify — Productivity App',
            category: 'Mobile App',
            year: '2025',
            description:
                'Task-management mobile application engineered to help students and professionals organize daily workflows, deadlines, and priorities effortlessly.',
            highlights: [
                'Focused on productivity, task organization, and distraction-free UX',
                'Real-time cloud sync and structured task categorization',
                'Smooth mobile animations and responsive layouts across screen sizes',
            ],
            tech: ['Flutter', 'Dart', 'Firebase', 'State Management'],
            github: 'https://github.com/Vishesh-Nagar',
            color: 'from-purple-500 to-indigo-600',
        },
    ] as Project[],

    education: [
        {
            year: '2025 – Present',
            degree: 'Integrated Master of Computer Applications (IMCA)',
            institution: 'University of Kota (UOK), Kota, Rajasthan',
            semester: 'Currently in 3rd Semester',
            focus: 'Computer Science, Full-Stack Web & Mobile App Development',
        },
        {
            year: '2024',
            degree: 'Senior Secondary (12th Grade)',
            institution: 'Arihant Senior Secondary School, Kota',
            score: '87% Overall (98 Marks in Computer Science)',
        },
    ] as EducationItem[],

    certifications: [
        {
            name: 'SQL Database Certification',
            issuer: 'IBM',
            date: '2025',
            image: '/images/sql-certificate.png',
            pdf: '/IBM SQL Certificate _ Vishesh.pdf',
        },
        {
            name: 'HTML, CSS & Web Development',
            issuer: 'Udemy',
            date: '2024',
            image: '/images/html-css-certificate.jpg',
        },
        {
            name: 'Python & CS Specialization',
            issuer: 'Coursera',
            date: '2024',
            image: '/images/coursera-specialization.jpg',
        },
    ] as Certification[],

    skills: [
        {
            title: 'App Development',
            badge: 'Mobile & Cross-Platform',
            skills: [
                { name: 'Flutter / Dart', level: 88 },
                { name: 'Firebase (Auth & Firestore)', level: 85 },
                { name: 'Mobile UI/UX Design', level: 86 },
                { name: 'Android & iOS Builds', level: 80 },
                { name: 'REST APIs & State Mgmt', level: 82 },
            ],
        },
        {
            title: 'Web & Programming',
            badge: 'Frontend & Backend',
            skills: [
                { name: 'HTML5 / CSS3 / Tailwind', level: 95 },
                { name: 'JavaScript / React / Next.js', level: 85 },
                { name: 'Python', level: 88 },
                { name: 'C / C++', level: 82 },
                { name: 'SQL / Database Design', level: 80 },
            ],
        },
        {
            title: 'Design, Media & Tools',
            badge: 'Creative & Workflow',
            skills: [
                { name: 'UI/UX Implementation', level: 88 },
                { name: 'Figma & Web Design', level: 82 },
                { name: 'Video & Content Editing', level: 85 },
                { name: 'Git / GitHub', level: 85 },
                { name: 'SEO & Performance', level: 84 },
            ],
        },
    ] as SkillCategory[],

    blogs: [
        {
            slug: 'kota-web-developer-vishesh-nagar-webcrafters-executive-plans',
            title: 'Vishesh Nagar — Web Developer & Web Designer in Kota | WebCrafters & Executive Plans',
            excerpt:
                'Looking for a reliable Kota web developer and web designer? Discover how Vishesh Nagar builds fast, SEO-ready websites and mobile apps with WebCrafters and Executive Plans.',
            date: 'December 2026',
            readTime: '3 min read',
            tags: ['Kota Web Developer', 'Vishesh Nagar Kota', 'Web Designer', 'WebCrafters', 'Executive Plans'],
            content: [
                'As a dedicated Kota web developer and web designer based in Talwandi, Kota, Rajasthan, I specialize in crafting responsive websites, custom web applications, and cross-platform mobile apps that help local businesses and startups stand out online. Currently pursuing my Integrated Master of Computer Applications (IMCA — 3rd Semester) at the University of Kota (UOK), I combine strong computer science fundamentals with real-world client delivery.',
                'Alongside my academic journey, I actively collaborate with the WebCrafters organization (webcrafters.tevoit.in) and work under our agency banner, Executive Plans. Together, we focus on clean UI/UX implementation, search engine optimization (SEO), high-performance frontend engineering, and conversion-focused digital experiences for clients across Kota and beyond.',
                'Whether a business needs a hospital portal like Shree Kalyan Hospital, an educational platform like Bhavya Computer Classes, or a modern residential showcase like Aryan Heights, every project is built mobile-first, animated smoothly for phones, tablets, and desktops, and structured so customers searching for services on Google can find it effortlessly.',
            ],
        },
        {
            slug: 'mobile-app-development-flutter-firebase-kota',
            title: 'From Aapno College to Taskify: Building Cross-Platform Mobile Apps with Flutter & Firebase',
            excerpt:
                'How I design and engineer responsive Android and iOS applications using Flutter, Dart, and Firebase—bridging student communities and daily productivity.',
            date: 'November 2026',
            readTime: '4 min read',
            tags: ['App Developer', 'Flutter', 'Dart', 'Firebase', 'Mobile UI/UX'],
            content: [
                'Modern users expect mobile apps to feel instant, intuitive, and visually cohesive on every screen size. As an App Developer working with Flutter and Dart, I build cross-platform Android and iOS applications from a single, maintainable codebase without sacrificing native 60fps performance.',
                'In Aapno College, a student-focused college community app, the goal was to give students a unified space to connect, interact, and access campus updates. By pairing Flutter with Firebase authentication and real-time cloud data, students get instant updates and a smooth, modern interface.',
                'With Taskify, my productivity and organization app, I focused heavily on clean UI/UX implementation—reducing friction so users can capture tasks, organize priorities, and stay productive without clutter. These projects reflect my core philosophy as a developer: practical engineering backed by thoughtful design.',
            ],
        },
        {
            slug: 'seo-web-design-performance-kota-businesses',
            title: 'Why Mobile Compatibility, Smooth Animations & Local SEO Matter for Your Business Website',
            excerpt:
                'A look into how modern web design, Google SEO structure, and WhatsApp lead integration help businesses in Kota convert visitors into real clients.',
            date: 'October 2026',
            readTime: '3 min read',
            tags: ['Web Designer', 'SEO Kota', 'Responsive Design', 'Next.js'],
            content: [
                'A great website is more than just visual aesthetics—it must load fast on mobile networks, eliminate horizontal overflow on smaller viewports, and communicate clearly with both users and search engines. When someone searches for "Kota web developer", "web designer in Kota", or "Vishesh Nagar Kota", structured metadata, semantic HTML, and helpful content make all the difference.',
                'In my web design workflow at WebCrafters and Executive Plans, every layout is tested across mobile phones, tablets, and desktop monitors. Animations powered by GSAP and Framer Motion are tuned for GPU acceleration so they feel fluid without draining battery or causing layout shifts.',
                'Finally, integrating direct communication channels—like a structured WhatsApp inquiry form—turns passive website visitors into instant, formatted client conversations, making it effortless for local businesses to grow online.',
            ],
        },
    ] as BlogPost[],
};
