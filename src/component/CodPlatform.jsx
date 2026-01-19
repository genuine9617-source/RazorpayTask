import React, { useState, useEffect } from 'react';
import NavigationBar from './NavigationBar';

export default function CheckoutLanding() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className=" overflow-hidden relative p-0 bg-blue">
      {/* Main Container */}
      <div style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '10%',
        marginTop: '3rem',
        backgroundColor:'blue'
      }}>
        {/* <NavigationBar /> */}
      </div>
      <div
        style={{
          width: "100%",
          height: "100vh",
          position: "relative",
          overflow: "hidden",
          background: "transparent",
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          // justifyContent: 'space-between',
          // padding: '0 5rem'
          padding: 0
        }}
      >

        {/* Left Side - 3D Elements */}





        <div style={{
          flex: 1,
          color: 'white',
          textAlign: 'left',
          //   paddingLeft: '1rem'
          marginLeft: '10rem'
        }}>
          <h1 style={{
            fontSize: '4rem',
            // fontWeight: 'bold',
            marginBottom: '1.5rem',
            lineHeight: '1.1'
          }}>
            COD Appears, Only<br />
            for the Right Ones.
          </h1>
          <p style={{
            fontSize: '1rem',
            marginBottom: '3rem',
            opacity: 0.9
          }}>

            No more risky deliveries, just smarter secisions , silently made.
          </p>

          {/* Scroll Indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            // marginTop:'rem'
          }}>
            <span style={{
              display: 'flex',
              marginTop: '6rem',
              gap: '0.5rem',
            }}> <div style={{
              width: '40px',
              height: '64px',
              border: '2px solid rgba(255,255,255,0.5)',
              borderRadius: '5px',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              padding: '8px',
              animation: 'bounce 2s ease-in-out infinite'
            }}>
                <div style={{
                  width: '6px',
                  height: '12px',
                  background: 'rgba(255,255,255,0.7)',
                  borderRadius: '3px'
                }} />
              </div>  Swipe down for the <br /> science behind the magic</span>

          </div>
        </div>







        {/* Right Side - Text Content */}
        <div style={{
          display: 'flex',
          alignItems: 'flex-end',
          flex: 1,
          flexDirection: 'column',
          marginBottom: '-20rem',
          // marginLeft:'-5rem'
          // justifyContent:'start'
          gap: 0
        }}>
          {/* Face ID Icon */}

          <div style={{
            display: 'flex',
            // gap: '2rem',
            alignItems: 'flex-end',
            flex: 1,
            flexDirection: 'row',
            marginLeft: '9rem',
            gap: '2rem',
            marginBottom: '-6rem'

          }}>

            <div style={{
              position: 'absolute'

            }}>
              <img style={{ width: '5rem', height: '15rem' }} src="..\..\src\assets\a.png" />
            </div>


            {/* Video Section */}
            {/* <div></div> */}
            <div>
              <video
                playsInline
                loop
                autoPlay
                muted
                preload="auto"
                style={{
                  // width: "10vw",
                  // height: "10vh",
                  maxWidth: '120%',
                  background: "transparent",
                  zIndex: 9,
                  objectFit: 'cover',
                  position: 'relative',
                  marginLeft: '-11rem',
                  // marginBottom:'-1rem'


                }}
              >
                <source
                  style={{ width: 'auto', height: 'auto' }}
                  src="https://framerusercontent.com/assets/gB1m4z9zNtl0N81I7KRKGxandA.mov"
                  type='video/quicktime; codecs="hvc1"'
                />
                <source
                  style={{ width: 'auto', height: 'auto' }}
                  src="https://framerusercontent.com/assets/QEGCy18UF7QGRTkzUR0SdCE9Xk.webm"
                  type="video/webm"
                />
              </video>
            </div>

            {/* Location Pin */}
            <div style={{
              // width: '25rem',
              // height: '25rem',
              position: 'absolute'


            }}>
              <img style={{ width: '10rem', marginLeft: '18rem' }} src="..\..\src\assets\d.png" />
            </div>
          </div>

          <div>
            <img
              src="..\..\src\assets\c.png"
              style={{
                width: "60vw",
                height: "20rem",
                // position: "absolute",
                bottom: "-30rem",
              }}
            />


          </div>



        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px);
          }
          50% { 
            transform: translateY(-20px);
          }
        }

        @keyframes bounce {
          0%, 100% { 
            transform: translateY(0);
          }
          50% { 
            transform: translateY(-10px);
          }
        }
      `}</style>
    </div>
  );
}

