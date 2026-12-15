import type { Metadata } from 'next';
import Skills from '@/components/Skills';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
    title: 'Skills | Flutter App Developer & Web Designer',
    description:
        'Technical skills of Vishesh Nagar: Flutter, Dart, Firebase, React, Next.js, HTML5, CSS3, JavaScript, Python, C/C++, SQL, UI/UX, and Video Editing.',
};

export default function SkillsPage() {
    return (
        <main className="min-h-screen pt-20 overflow-x-clip">
            <Navbar />
            <Skills />
            <Footer />
            <FloatingActions />
        </main>
    );
}
