import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    absolute: 'Botify.AI | Portfolio & Case Studies',
  },
  description: 'Explore our curated selection of autonomous systems, logic engines, and premium web architectures deployed in production environments.',
  openGraph: {
    title: 'Botify.AI Portfolio & Case Studies',
    description: 'Explore our curated selection of autonomous systems, logic engines, and premium web architectures deployed in production environments.',
  }
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
