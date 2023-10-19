import { motion } from "framer-motion";
import Footer from "./footer/footer";
import MainSection from "./main/mainSection";
import HeroSection from "./components/HeroSection";
import Navigation from "./components/nav";
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'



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
