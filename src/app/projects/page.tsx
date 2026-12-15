import type { Metadata } from 'next';
import Projects from '@/components/Projects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
    title: 'Projects | Apps & Client Websites in Kota',
    description:
        'Explore mobile apps (Aapno College, Taskify) and client websites (Shree Kalyan Hospital, Bhavya Computer Classes, Aryan Heights) built by Vishesh Nagar.',
};

export default function ProjectsPage() {
    return (
        <main className="min-h-screen pt-20 overflow-x-clip">
            <Navbar />
            <Projects />
            <Footer />
            <FloatingActions />
        </main>
    );
}
