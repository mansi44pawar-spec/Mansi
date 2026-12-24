import { useEffect, useState } from 'react';
import type { Language } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesAndAbout } from './components/ServicesAndAbout';
import { FoodGallery } from './components/FoodGallery';
import { WinterSpecialParathas } from './components/WinterSpecialParathas';
import { WhyChooseUs } from './components/WhyChooseUs';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { BookingSection } from './components/BookingSection';
import { MapsAndContact } from './components/MapsAndContact';
import { Footer } from './components/Footer';
import { MobileQuickBar } from './components/MobileQuickBar';

const LANG_STORAGE_KEY = 'shreeji_rasoi_lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'hi') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'hi';
  });

  const [prefilledDish, setPrefilledDish] = useState<string>('');

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  const handleSelectDishForTiffin = (dishName: string) => {
    setPrefilledDish(dishName);
    const el = document.getElementById('tiffin-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <Header lang={lang} onLanguageChange={setLang} />

      <main className="flex-1">
        <Hero lang={lang} onLanguageChange={setLang} />
        <ServicesAndAbout lang={lang} />
        <FoodGallery lang={lang} onSelectDishForTiffin={handleSelectDishForTiffin} />
        <WinterSpecialParathas lang={lang} onSelectDishForTiffin={handleSelectDishForTiffin} />
        <WhyChooseUs lang={lang} />
        <TestimonialsCarousel lang={lang} />
        <BookingSection lang={lang} prefilledDish={prefilledDish} />
        <MapsAndContact lang={lang} />
      </main>

      <Footer lang={lang} onLanguageChange={setLang} />
      <MobileQuickBar lang={lang} />
    </div>
  );
}
