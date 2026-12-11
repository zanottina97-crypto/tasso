/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TassoPokerCup } from './components/TassoPokerCup';
import { SpecialEvents } from './components/SpecialEvents';
import { ClubIdentity } from './components/ClubIdentity';
import { CalendarAndGallery } from './components/CalendarAndGallery';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#071710] text-[#F4EFE6]">
      <Navbar />
      <main>
        <Hero />
        <TassoPokerCup />
        <SpecialEvents />
        <ClubIdentity />
        <CalendarAndGallery />
        <ContactsSection />
      </main>
      <Footer />
    </div>
  );
}
