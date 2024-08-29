import Footer from "./footer/footer";
import MainSection from "./main/mainSection";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/nav";

/*
NOTE:
This is the entry level. The root of the entire website.
You can think of this as the index.html

Run in localhost:
npm run dev

*/

export default function Home() {

  
  return (
    <>
      <Navigation />
      <HeroSection />
      <MainSection />
      <Footer />
    </>
  );
}
