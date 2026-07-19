import type { Metadata } from 'next';
import Contact from '@/views/Contact';

export const metadata: Metadata = {
  title: 'Contact',
  description: "Have a project, a role, or just want to say hi? Send Hamza Ali a message and get a reply within a day.",
};

export default function Page() {
  return <Contact />;
}
