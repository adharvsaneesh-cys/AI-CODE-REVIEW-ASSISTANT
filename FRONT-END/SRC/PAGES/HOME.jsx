import HowItWorks from "../COMPONENTS/HowItWorks";
import Stats from "../COMPONENTS/Stats";
import Features from "../COMPONENTS/Features";
import Navbar from "../COMPONENTS/layouts/navbar";
import Hero from "../COMPONENTS/Hero";
import Footer from "../COMPONENTS/layouts/footer";
import { useNavigate } from "react-router-dom";
export default function Home() { const navigate = useNavigate();

const goToLogin = () => {
  navigate("/login");
};
  return (
    <>
      <Navbar onLogin={goToLogin} />
<Hero onLogin={goToLogin} />
      <Features />
      <Stats />
      <HowItWorks />
      <Footer />
    </>
  );
}