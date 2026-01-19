import React, { useState, useEffect, useRef } from "react";
import "./StickyNavbar.css";
import CustomDropdown from "./CustomDropdown";
import MegaMenu from "./common/MegaMenu";
import Header from "./common/header/Header";
import MiddleContent from "./common/MiddleContent";
export default function StickyNavbarBootstrap() {
  const [isSticky, setIsSticky] = useState(false);
  const containerRef = useRef(null);
  const navbarRef = useRef(null);
  const [fadeProgress, setFadeProgress] = useState(0);
  const [openHeadPhone, setOpenHeadPhone] = useState(false);
  const [openMegaMenu, setOpenMegaMenu] = useState({
    home: false,
    about: false,
    service: false,
    contact: false,
  });

  const handleMegaMenu = (key, value) => {
    setOpenMegaMenu((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  let options = ["1", "2"];
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const height = containerRef.current.offsetHeight;

      // how much user has scrolled inside hero
      const scrolled = Math.min(Math.max(-rect.top, 0), height);

      // progress from 0 → 1
      const progress = scrolled / height;

      setFadeProgress(progress);

      // existing sticky logic
      const halfwayPoint = height / 2;
      const hasScrolledPastTop = rect.top <= 0;
      const hasScrolledPastHalf = Math.abs(rect.top) >= halfwayPoint;

      setIsSticky(hasScrolledPastTop && !hasScrolledPastHalf);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div>
        {/* Container div with video/content */}
        <div ref={containerRef} className="hero-section">
          {/* Navbar */}
          {/* <nav
            ref={navbarRef}
            className={`p-sm-1 pt-0 navbar navbar-expand-lg ${
              isSticky
                ? "navbar-sticky navbar-transparent"
                : "navbar-absolute navbar-transparent"
            }`}
            style={{
              opacity: 1 - fadeProgress,
              transform: `translateY(-${fadeProgress * 30}px)`,
              transition: "opacity 0.1s linear, transform 0.1s linear",
            }}
          >
            <div className="container-fluid p-0">
              {/* <div className="d-flex">
                <div
                  style={{
                    // width: "100%",
                    // height: "100%",
                    aspectRatio: "inherit",
                  }}
                >
                  <svg
                    style={{ width: "100%" }}
                    viewBox="0 0 140 30"
                    preserveAspectRatio="none"
                    width="100%"
                    height="100%"
                  >
                    <use href="#svg1874922271_5902" />
                  </svg>
                </div>

                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  aria-controls="navbarNav"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div
                  className="p-0 collapse navbar-collapse justify-content-end"
                  id="navbarNav"
                >
                  <ul className="navbar-nav h-100">
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Home
                      </a>
                    </li>
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        About
                      </a>
                    </li>
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Services
                      </a>
                    </li>
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div> */}
              {/* <Header />
              <div className="d-flex">
                <div
                  style={{
                    // width: "100%",
                    // height: "100%",
                    aspectRatio: "inherit",
                  }}
                >
                  <svg
                    style={{ width: "100%" }}
                    viewBox="0 0 140 30"
                    preserveAspectRatio="none"
                    width="100%"
                    height="100%"
                  >
                    <use href="#svg1874922271_5902" />
                  </svg>
                </div>

                <button
                  className="navbar-toggler"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  aria-controls="navbarNav"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>

                <div
                  className="p-0 collapse navbar-collapse justify-content-end"
                  id="navbarNav"
                >
                  <ul className="navbar-nav h-100">
                    <li
                      className="nav-item hover-border d-flex align-items-center"
                      onMouseEnter={() => handleMegaMenu("home", true)}
                      onMouseLeave={() => handleMegaMenu("home", false)}
                    >
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Home
                      </a>

                      {openMegaMenu.home && (
                        <div style={{}}>
                          <MegaMenu variant="large" />
                        </div>
                      )}
                    </li>
                    <li
                      className="nav-item hover-border d-flex align-items-center"
                      onMouseEnter={() => handleMegaMenu("about", true)}
                      onMouseLeave={() => handleMegaMenu("about", false)}
                    >
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        About
                      </a>
                      {openMegaMenu.about && (
                        <div style={{}}>
                          <MegaMenu variant="small" />
                        </div>
                      )}
                    </li>
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Services
                      </a>
                      {openMegaMenu.service && (
                        <div style={{}}>
                          <MegaMenu />
                        </div>
                      )}
                    </li>
                    <li className="nav-item hover-border d-flex align-items-center">
                      <a
                        className={`nav-link ${
                          isSticky ? "nav-link-light" : "nav-link-light"
                        }`}
                        href="#"
                      >
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </nav> */} 
          {/* Video Background */}
          <div className="relative d-flex align-items-center justify-content-center h-100 w-100" style={{ position: 'absolute', top: 1, left: 0, right: 0, bottom: 0, zIndex: 1 }}>
            <div className="text-center text-white w-100 h-100">
              <video
                src="https://framerusercontent.com/assets/jtISvDNBQbqMfCX7CyjtbDQqdg4.mp4"
                autoPlay
                preload="auto"
                muted
                playsInline
                style={{
                  cursor: "auto",
                  width: "100%",
                  height: "100%",
                  borderRadius: "0px",
                  display: "block",
                  objectFit: "cover",
                  backgroundColor: "rgba(0, 0, 0, 0)",
                  objectPosition: "50% 50%",
                }}
              ></video>
            </div>
          </div>
          
          {/* Overlay Content */}
          <Header />
          <MiddleContent/>

          {/* Scroll indicator */}
          <div className="scroll-indicator">
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M12 4l-8 8h5v8h6v-8h5z" transform="rotate(180 12 12)" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
