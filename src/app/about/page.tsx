import type { Metadata } from 'next';
import About from '@/components/About';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
    title: 'About | Kota Web Developer & App Developer',
    description:
        'About Vishesh Nagar — IMCA 3rd Semester student at University of Kota, working with WebCrafters and Executive Plans as a Web Developer, App Developer, and Web Designer.',
};

export default function AboutPage() {
    return (
        <main className="min-h-screen pt-20 overflow-x-clip">
            <Navbar />
            <About />
            <Footer />
            <FloatingActions />
        </main>
    );
}
