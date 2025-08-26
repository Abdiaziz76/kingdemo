import { Metadata } from 'next';
import HeroSection from '@/app/components/HeroSection';
import ImageSlider from '@/app/components/ImageSlider';
import ProjectHighlights from '@/app/components/ProjectHighlights';
import FinancingSection from '@/app/components/FinancingSection';
import GHLForm from '@/app/components/GHLForm';

export const metadata: Metadata = {
  title: 'Kings Courtyard - Luxury Apartments in Kilimani | Kings Developers',
  description: 'Own a piece of Kilimani with our luxury 2 & 3 bedroom apartments starting from Kshs 13.5M. Spacious units in prime location with flexible payment plans.',
  keywords: 'Kings Courtyard, Kilimani apartments, luxury apartments Kenya, Kings Developers, real estate Nairobi',
  openGraph: {
    title: 'Kings Courtyard - Luxury Apartments in Kilimani',
    description: 'Own a piece of Kilimani with our luxury 2 & 3 bedroom apartments starting from Kshs 13.5M',
    url: 'https://kingsdevelopers.com/projects/kings-courtyard',
    siteName: 'Kings Developers',
    type: 'website',
  }
};

export default function KingsCourtyardPage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <ImageSlider />
      <ProjectHighlights />
      {/* <FinancingSection /> */}
      <GHLForm />
    </div>
  );
}
