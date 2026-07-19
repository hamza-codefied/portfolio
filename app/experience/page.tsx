import type { Metadata } from 'next';
import Experience from '@/views/Experience';

export const metadata: Metadata = {
  title: 'Experience',
  description: "A timeline of the teams Hamza Ali has worked with and grown through as a full stack engineer.",
};

export default function Page() {
  return <Experience />;
}
