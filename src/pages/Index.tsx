import { useState } from 'react';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { TrendingSection } from '@/components/TrendingSection';
import { Footer } from '@/components/Footer';
import { useToast } from '@/hooks/use-toast';

const Index = () => {
  const { toast } = useToast();

  const handleSearch = (query: string) => {
    toast({
      title: "Searching...",
      description: `Looking for "${query}"`,
    });
    // In a real app, this would trigger an API search
    console.log('Searching for:', query);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <HeroSection onSearch={handleSearch} />
        <TrendingSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
