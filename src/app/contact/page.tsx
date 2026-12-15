import type { Metadata } from 'next';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingActions from '@/components/FloatingActions';

export const metadata: Metadata = {
    title: 'Contact | Hire Vishesh Nagar (Kota Web & App Developer)',
    description:
        'Contact Vishesh Nagar in Kota, Rajasthan via formatted WhatsApp inquiry (+91 7878314215) or email for Web Development, App Development, and Web Design.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen pt-20 overflow-x-clip">
            <Navbar />
            <Contact />
            <Footer />
            <FloatingActions />
        </main>
    );
}
