import { useCallback, useState } from 'react';
import type { PhotoFrame } from '../data/gallery';
import { CustomCursor } from '../components/CustomCursor';
import { Intro } from '../components/Intro';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Gallery } from '../components/Gallery';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Journey } from '../components/Journey';
import { Expertise } from '../components/Expertise';
import { Process } from '../components/Process';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { PhotoViewer } from '../components/PhotoViewer';
import { BookingModal } from '../components/BookingModal';

export function Home() {
  const [introFinished, setIntroFinished] = useState(false);
  const [activeFrame, setActiveFrame] = useState<PhotoFrame | null>(null);
  const [viewerList, setViewerList] = useState<PhotoFrame[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setIntroFinished(true);
  }, []);

  const handleSelectFrame = useCallback((frame: PhotoFrame, list: PhotoFrame[]) => {
    setViewerList(list);
    setActiveFrame(frame);
  }, []);

  const handleCloseViewer = useCallback(() => {
    setActiveFrame(null);
  }, []);

  const handleOpenBooking = useCallback(() => {
    setBookingOpen(true);
  }, []);

  const handleCloseBooking = useCallback(() => {
    setBookingOpen(false);
  }, []);

  return (
    <div className="film-grain min-h-screen bg-[#101010] text-[#F4F0E8]">
      {!activeFrame && !bookingOpen && <CustomCursor />}
      <Intro onComplete={handleIntroComplete} />
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        <Hero introFinished={introFinished} onOpenBooking={handleOpenBooking} />
        <Gallery onSelectFrame={handleSelectFrame} />
        <Services />
        <About />
        <Journey />
        <Expertise />
        <Process />
        <Contact onOpenBooking={handleOpenBooking} />
      </main>

      <Footer />

      <PhotoViewer
        frame={activeFrame}
        frames={viewerList}
        onClose={handleCloseViewer}
        onNavigate={setActiveFrame}
      />

      <BookingModal isOpen={bookingOpen} onClose={handleCloseBooking} />
    </div>
  );
}
