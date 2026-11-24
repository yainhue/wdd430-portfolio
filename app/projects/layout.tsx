import "../globals.css";
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

export const metadata = {
  title: "Yain Huento | Portfolio",
  description: "Welcome to Yain's portfolio!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <ul className="flex gap-5 flex-row m-5 text-center items-center justify-center">
          <li><Link href="/projects/opensource">Open Source Projects</Link></li>
          <li><Link href="/projects/school">School Projects</Link></li>
          <li><Link href="/projects/create">Create a Project</Link></li>
        </ul>    
        {children}
        </div>
  );
}