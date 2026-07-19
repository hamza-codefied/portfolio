import type { Metadata } from 'next';
import About from '@/views/About';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Hamza Ali is a full stack engineer with 2+ years of experience building production-grade web applications across the front-end and back-end.',
};

export default function Page() {
  return <About />;
}
