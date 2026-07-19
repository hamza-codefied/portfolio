import type { Metadata } from 'next';
import Projects from '@/views/Projects';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    "A collection of live products Hamza Ali has designed and developed — from SaaS platforms and AI tools to e-commerce and enterprise dashboards.",
};

export default function Page() {
  return <Projects />;
}
