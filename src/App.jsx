import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import StickyNavbar from "./component/StickyNavbar";
// import CloudRevealSection from "./component/common/clouds/Cloud";
import CloudGrowSection from "./component/common/clouds/Cloud";
import ScrollCloudSection from "./component/common/clouds/Cloud";
import CloudScrollSection from "./component/common/NavBar/nav";
import RazorpayMagicCheckout from "./component/RazorPayMagic";
import RazorPayMagic from "./component/Razorpay_Magic";
import TestimonialFold from "./component/TestimonialFold";
import StaticCard from "./component/StaticCard";
import FlipCardCarousel from "./component/FlipCarousel";
import FAQSection from "./component/Faq";
import Footer from "./component/Footer";
import CheckoutLanding from "./component/CheckoutLanding";
import CodPlatform from "./component/CodPlatform";
// import AnimatedScrollPage from "./component/common/NavBar";
// import Navbar from "./component/common/NavBar";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      {" "}
      {/* <Navbar /> */}
      <StickyNavbar />
      {/* <AnimatedScrollPage /> */}
      {/* <div
        style={{
          zIndex: 2,
          backgroundColor: "#fff",
          flexFlow: "column",
          flex: "none",
          placeContent: "center flex-start",
          alignItems: "center",
          gap: 0,
          width: "100%",
          height: "min-content",
          padding: 0,
          display: "flex",
          position: "relative",
          overflow: "visible",
        }}
      >
        <div
          style={{
            height: "100%",
            display: "flex",
            alignContent: "center",
            justifyContent: "center",
            alignItems: "center",
            position: "sticky",
          }}
        >
          <ScrollCloudSection />
        </div>
      </div> */}
      <div>
        <CloudScrollSection />
      </div>
      <div style={{  background: "linear-gradient(180deg, #52a2bf 0%, #5fb3d1 15%, #fff 160%)",  }}>
           <CodPlatform />
           </div>
      <RazorPayMagic />
      <StaticCard />
      <FlipCardCarousel />
      <TestimonialFold />
      <FAQSection />
      <Footer />
    </>
  );
}

export default App;
