import About from "@/components/About";
import ContactUs from "@/components/Contact";
import Dishes from "@/components/Dishes";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Header from "@/components/HomeBanner";

 

export default function Home() {
  return ( 
      <>
        <Header/>
        <Hero/>
        <Dishes/>
        <About/>
        <ContactUs/>
        <Footer/>
      </>
  )
}
