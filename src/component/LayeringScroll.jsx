import React, { useState, useEffect, useRef } from "react";

const LayeringScroll = ({ Component1, Component2 }) => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const containerRef = useRef(null);
  const component1Ref = useRef(null);
  const component2Ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || !component1Ref.current) return;

      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      // Get the height of Component1
      const component1Height = component1Ref.current.scrollHeight;

      // Slow down the reveal by increasing the scroll distance
      // Start revealing earlier and take more scroll distance to complete
      const revealDuration = window.innerHeight * 2; // Takes 2 viewports to fully reveal (adjust this for speed)
      const revealStartPoint = component1Height - revealDuration;

      // Calculate progress for Component2 reveal
      const progress = Math.min(
        Math.max((scrollTop - revealStartPoint) / revealDuration, 0),
        1
      );

      setScrollProgress(progress);
    };

    handleScroll(); // Initial call
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      {/* Progress Bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "4px",
          width: "100%",
          background: "rgba(0,0,0,0.1)",
          zIndex: 10000,
        }}
      >
        {/* <div
          style={{
            height: "100%",
            width: `${scrollProgress * 100}%`,
            background: "linear-gradient(90deg, #f093fb 0%, #00f2fe 100%)",
            transition: "width 0.1s ease-out",
          }}
        /> */}
      </div>

      {/* Component 1 - Scrolls normally */}
      <div ref={component1Ref} style={{ position: "relative", zIndex: 1 }}>
        <Component1 />
      </div>

      {/* Component 2 - Layers on top while Component1 is visible */}
      <div style={{ position: "relative", zIndex: 2, marginTop: "-100vh" }}>
        {/* Sticky Container for Component 2 reveal */}
        <div
          style={{
            position: "sticky",
            top: 0,
            height: "100vh",
            width: "100vw",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              height: `${scrollProgress * 100}%`,
              transition: "height 0.05s linear",
              overflow: "hidden",
            }}
          >
            {/* Component 2 rendered here for the reveal effect - building from bottom */}
            <div
              style={{
                height: "100vh",
                position: "absolute",
                bottom: 0,
                left: 0,
                width: "100%",
              }}
            >
              <Component2 />
            </div>
          </div>
        </div>

        {/* Extra space for the slower reveal animation (2 viewports) */}
        <div style={{ height: "300vh" }}></div>

        {/* Actual Component 2 that scrolls normally after reveal */}
        {/* {scrollProgress >= 0.99 && (
          <div ref={component2Ref} style={{ position: "relative" }}>
            <Component2 />
          </div>
        )} */}
      </div>

      {/* Scroll Indicator */}
      {/* {scrollProgress < 0.05 && (
        <div
          style={{
            position: "fixed",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            color: "white",
            fontSize: "1rem",
            zIndex: 10000,
            opacity: 0.7,
            animation: "bounce 2s infinite",
            textAlign: "center",
            textShadow: "0 2px 4px rgba(0,0,0,0.5)",
          }}
        >
          ↓ Scroll Down ↓
        </div>
      )} */}

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-10px); }
        }
      `}</style>
    </div>
  );
};

export default LayeringScroll;
