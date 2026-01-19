import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import "../../../StickyNavbar.css";
import "./index.css";
import CheckoutLanding from "../../../CheckoutLanding";
import CodPlatform from "../../../CodPlatform";
import LayeringScroll from "../../../LayeringScroll";


export default function CloudScrollSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["center start", "end end"], // Utilize the full height of the section
  });

 
  const scale = useTransform(scrollYProgress, [0, 0.7], [0.2, 1]);
  /* ---------------- PHASE 1: GROW WIDTH ---------------- */
  // It stays pinned, so we just animate width
  const normalizedScale = useTransform(scale, [0.15, 1], [0, 1]);
  const cloudLeftX = useTransform(normalizedScale, [0.2, 1], [0, -400]);
  const cloudRightX = useTransform(normalizedScale, [0.2, 0.9], [0, 500]);
  const cloudBottomY = useTransform(normalizedScale, [0.2, 0.9], [0, 200]);

  const width = useTransform(scrollYProgress, [0, 0.9], ["20%", "100%"]);
  const height = useTransform(scrollYProgress, [0, 0.9], ["20%", "100%"]);
  // Optional: Add a border radius change for polish
  const borderRadius = useTransform(scrollYProgress, [0, 0.4], ["50px", "0px"]);

  /* ---------------- PHASE 2: CLEAR CLOUDS ---------------- */
  const cloudFrontOpacity = useTransform(scrollYProgress, [0.4, 0.6], [1, 0]);
  const cloudMidOpacity = useTransform(scrollYProgress, [0.4, 0.7], [1, 0]);
  const cloudBackOpacity = useTransform(scrollYProgress, [0.4, 0.8], [1, 0]);

  /* ---------------- SIDE CONTENT ANIMATION ---------------- */
  // Left content moves left, Right content moves right
  const leftContentX = useTransform(scrollYProgress, [0.4, 0.8], [0, -200]);
  const rightContentX = useTransform(scrollYProgress, [0.4, 0.8], [0, 200]);
  const sideContentOpacity = useTransform(scrollYProgress, [0.4, 0.7], [1, 0.3]);

  /* ---------------- INNER CONTENT ---------------- */
  const contentOpacity = useTransform(scrollYProgress, [0.5, 0.85], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.5, 0.85], [50, 0]);

  return (
    <section ref={sectionRef} className="cloud-scroll-track">
      {/* This wrapper is Sticky. It stays in the viewport 
        while the user scrolls through the 'cloud-scroll-track'
      */}
      <div className="cloud-sticky-wrapper">
        {/* BACKGROUND CONTENT (Behind the cloud) */}
        {/* Side Content */}
        <div className="background-content">
          <motion.div
            className="side left"
            style={{
              x: leftContentX,
              opacity: sideContentOpacity,
              fontSize: '3rem'
            }}
          >
            The MiSSING <br />
            PIECE


          </motion.div>
          <motion.div
            className="side right"
            style={{
              x: rightContentX,
              opacity: sideContentOpacity,
              fontSize: '3rem'
            }}
          >
            IN D2D <br />GROWTH

          </motion.div>
        </div>
        {/* THE EXPANDING CLOUD CONTAINER */}
        <motion.div
          style={{
            width,
            height,
            marginTop: "-50px",
            position: "relative",
            overflow: "hidden",
            borderRadius,
            background: "linear-gradient(180deg, #52a2bf 0%, #5fb3d1 15%, #fff 160%)",
          }}
        >


          {/* Dense cloud layers */}
          {/* Small clouds initial layout */}
          <Cloud
            width={"1000px"}
            height={"550px"}
            initialX={-35}
            initialY={-25}
            x={cloudLeftX}
          />
          <Cloud
            width={"908px"}
            height={"504px"}
            initialX={30}
            initialY={-40}
            x={cloudRightX}
          />
          <Cloud
            width={"700px"}
            height={"400px"}
            initialX={0}
            initialY={25}
            y={cloudBottomY}
            zIndex={"0"}
          />





          {/* CONTENT REVEALED INSIDE */}
          <motion.div
            className="cloud-inner"
            style={{
              opacity: contentOpacity,
              y: contentY,
              display: 'flex',
              direction: 'row',
              display: 'flex',
              position: 'absolute',
              marginTop: '20%',
              // paddingLeft:'-3rem'
              padding: '0rem'


            }}
          >
            <CheckoutLanding />
            {/* <LayeringScroll/> */}


            {/* <p>The clouds have cleared, and the width is 100%.</p> */}

            {/* <div
              style={{
                width: "100%",
                height: "30%",
                position: "relative",
                overflow: "hidden",
                background: "transparent",
                display: 'flex',
                flexDirection: 'row'
              }}
            >

              <img height={50} width={'100'} src="..\..\src\assets\b.png" />
              <img height={50} width={'100'} src="..\..\src\assets\c.png" />
              <video
                playsInline
                loop
                autoPlay
                muted
                preload="auto"
                style={{
                  // objectFit: "contain",
                  width: "100%",
                  height: "50%",
                  // position: "relative",
                  background: "transparent",
                  zIndex: 2,
                  marginLeft:'-30rem',
                  // alignItems:'center',
                  // marginTop: '40%'
                }}
              >
                <source
                  src="https://framerusercontent.com/assets/gB1m4z9zNtl0N81I7KRKGxandA.mov"
                  type='video/quicktime; codecs="hvc1"'
                  // style={{width: '100px', height: '100px'}}
                />
                <source
                  src="https://framerusercontent.com/assets/QEGCy18UF7QGRTkzUR0SdCE9Xk.webm"
                  type="video/webm"
                  // style={{width: '100px', height: '100px'}}
                />
                
              </video>
              <img height={50} width={'100'} src="..\..\src\assets\d.png" />
           
          </div>
      
            <div>
         <h1>sfvndkrdinf</h1>
            </div> */}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
function Cloud({
  width,
  height,
  initialX = 0,
  initialY = 0,
  x = 0,
  y = 0,
  zIndex,
}) {
  return (
    <motion.img
      src="https://framerusercontent.com/images/N2p4bjhoz4Zmev0cTW95ROBFbrE.png?width=607&height=405"
      style={{
        position: "absolute",
        top: `${20 + initialY}%`,
        left: `${50 + initialX}%`,
        x,
        y,
        translateX: "-50%",
        zIndex: zIndex || 1,
        opacity: 1, // lower opacity for soft look
        // filter: "blur(6px) drop-shadow(0 0 6px rgba(255,255,255,0.6))", // soften edges with blur and white glow
        mixBlendMode: "lighten", // blend softly with background
        pointerEvents: "none",
        userSelect: "none",
        // willChange: "transform, filter, opacity",
        perspective: "1200px",
        width: width,
        height: height,
        willChange: "transform",
        transform: "perspective(1200px) translateX(22.296px) scale(1.30354)",
      }}
      width={600}
      alt=""
    />
  );
}
