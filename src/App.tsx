import Header from "./components/Header";
import MobileMenu from "./components/MobileMenu";
import Progress from "./components/Progress";
import TransitionOverlay from "./components/TransitionOverlay";
import BackToTop from "./components/BackToTop";
import CrewPreview from "./components/CrewPreview";
import ContactSection from "./components/ContactSection";
import Lightbox from "./components/Lightbox";
import SiteFooter from "./components/SiteFooter";
import HomePage from "./HomePage";
import AboutPage from "./AboutPage";
import { useSiteInteractions } from "./hooks/useSiteInteractions";
import "./styles/index.css";


export default function App() {
  useSiteInteractions();
  return (
    <>
      <Progress />
      <TransitionOverlay />
      <Header />
      <MobileMenu />
      <BackToTop />
      <HomePage />
      <AboutPage />
      <CrewPreview />
      <ContactSection />
      <Lightbox />
      <SiteFooter />
    </>
  );
}
