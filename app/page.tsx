import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SNSIcons from "@/components/SNSIcons";
import PageTop from "@/components/PageTop";
import Hero from "@/components/Hero";
import Announcement from "@/components/Announcement";
import Copyright from "@/components/Copyright";
import LanguageToggle from "@/components/LanguageToggle";

export default function Home() {
  return (
    <>
      <Hero />
      <Header />
      <main className="relative z-10">
        <Announcement />
      </main>
      <LanguageToggle />
      <SNSIcons />
      <Footer />
      <Copyright />
      <PageTop />
    </>
  );
}
