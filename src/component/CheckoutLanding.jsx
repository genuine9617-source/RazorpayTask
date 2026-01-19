import React, { useState, useEffect } from 'react';


export default function CheckoutLanding() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className=" overflow-hidden relative p-0">
      {/* Main Container */}
      <div style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: '10%'
      }}>
        <div style={{
          width: '80%',
          background: '#fff',
          //   padding: '1rem 1rem',
          padding: '0.2rem',
          paddingRight: '3rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          margin: 'auto',
          //   marginTop:'3rem',
          position: 'absolute'
        }}>
          {/* Left Side - Navigation Links */}
          <div style={{
            display: 'flex',
            gap: '3rem',
            alignItems: 'center'
          }}>
            <button style={{
              background: 'transparent',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: '500',
              color: '#1a1a1a',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              transition: 'opacity 0.2s',
              //   borderWidth:'0.5rem'
            }}
              onMouseOver={(e) => e.target.style.opacity = '0.7'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              Boost Conversion
            </button>

            <button style={{
              background: 'transparent',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: '500',
              color: '#1a1a1a',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              transition: 'opacity 0.2s'
            }}
              onMouseOver={(e) => e.target.style.opacity = '0.7'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              COD Control
            </button>

            <button style={{
              background: 'transparent',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: '500',
              color: '#1a1a1a',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              transition: 'opacity 0.2s'
            }}
              onMouseOver={(e) => e.target.style.opacity = '0.7'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              Improve Purchase Intent
            </button>

            <button style={{
              background: 'transparent',
              border: 'none',
              fontSize: '1.1rem',
              fontWeight: '500',
              color: '#1a1a1a',
              cursor: 'pointer',
              padding: '0.5rem 1rem',
              transition: 'opacity 0.2s'
            }}
              onMouseOver={(e) => e.target.style.opacity = '0.7'}
              onMouseOut={(e) => e.target.style.opacity = '1'}
            >
              Build Loyalty
            </button>
          </div>

          {/* Right Side - CTA Buttons */}
          <div style={{
            display: 'flex',
            gap: '1rem',
            alignItems: 'center'
          }}>
            <button style={{
              background: 'white',
              border: '2px solid #4169E1',
              borderRadius: '2px',
              //   padding: '0.75rem 1rem',
              padding: '0.6rem',
              fontSize: '1rem',
              fontWeight: '600',
              color: '#4169E1',
              cursor: 'pointer',
              transition: 'all 0.2s'
            }}
              onMouseOver={(e) => {
                e.target.style.background = '#f0f4ff';
              }}
              onMouseOut={(e) => {
                e.target.style.background = 'white';
              }}
            >
              Book Demo
            </button>

            <button style={{
              background: '#4169E1',
              border: 'none',
              borderRadius: '4px',
              padding: '0.6rem',
              fontSize: '1rem',
              fontWeight: '600',
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s'
            }}
              onMouseOver={(e) => {
                e.target.style.background = '#3557c7';
              }}
              onMouseOut={(e) => {
                e.target.style.background = '#4169E1';
              }}
            >
              Get Started
              <span style={{ fontSize: '1.2rem' }}>→</span>
            </button>
          </div>
        </div>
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
          display: 'flex',

          alignItems: 'flex-end',
          flex: 1,
          flexDirection: 'column',
          // marginBottom: '-20rem',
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
            marginLeft: '6rem',
            gap: '2rem',
            marginBottom: 'rem'

          }}>

            <div style={{
              position: 'absolute'

            }}>
              <img style={{ width: '5rem', height: '15rem', marginBottom: '1.5rem' }} src="..\..\src\assets\a.png" />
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
                  marginLeft: '-13rem',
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
              <img style={{ width: '10rem', height: '15rem', marginLeft: '25rem' }} src="..\..\src\assets\d.png" />
            </div>
          </div>

          <div>
            <img
              src="..\..\src\assets\forest.png"
              style={{
                width: "55rem",
                height: "19rem",
                position: "absolute",
                bottom: "-6rem",
                left: "-5rem"
              }}
            />


          </div>



        </div>



        {/* Right Side - Text Content */}
        <div style={{
          flex: 1,
          color: 'white',
          textAlign: 'left',
          //   paddingLeft: '1rem'
          // marginLeft: '20rem'
        }}>
          <h1 style={{
            fontSize: '4rem',
            // fontWeight: 'bold',
            marginBottom: '1.5rem',
            lineHeight: '1.1'
          }}>
            They Tap Buy,<br />
            The Form Fills Itself.
          </h1>
          <p style={{
            fontSize: '1rem',
            marginBottom: '3rem',
            opacity: 0.9
          }}>
            Feels like the checkout already knew them.
          </p>

          {/* Scroll Indicator */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.9rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em'
          }}>
            <span>Swipe down for the science behind the magic</span>
            <div style={{
              width: '40px',
              height: '64px',
              border: '2px solid rgba(255,255,255,0.5)',
              borderRadius: '20px',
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
            </div>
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

