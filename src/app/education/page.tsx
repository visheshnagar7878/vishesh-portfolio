import type { Metadata } from 'next';
import Education from '@/components/Education';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
    title: 'Education & Certifications | University of Kota IMCA',
    description:
        'Education and certifications of Vishesh Nagar: IMCA 3rd Semester at University of Kota (UOK), 87% in 12th Grade, IBM SQL, Udemy & Coursera.',
};

export default function EducationPage() {
    return (
        <main className="min-h-screen pt-20 overflow-x-clip">
            <Navbar />
            <Education />
            <Footer />
            <FloatingActions />
        </main>
    );
}
