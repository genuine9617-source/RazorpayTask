import React, { useState } from "react";
import "./Razorpay_Magic.css";
export default function RazorPayMagic() {
  const [state, setState] = useState(0);
  return (
    <>
      <div className="container-magic">
        <div style={{ fontSize: '4rem', fontWeight: '500',color:'white' }}>The Magic? It's Now Self-Serve.</div>
        <div
          className="container bg-linear-grad-magic shadow h-100 d-flex justify-content-center align-items-center gap-5 p-5"
          style={{ borderRadius: "15px", maxWidth: "1400px" }}
        >

          <div className="d-flex flex-column gap-5">
            <h2 className="" style={{ color: "grey" }}>
              Supported Platform
            </h2>
            <div className="d-flex flex-column gap-1">
              <h5>Web Platforms</h5>
              <div className="d-flex gap-2">
                <div
                  className="align-items-center justify-items-center card d-flex p-3 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "auto", width: "auto", marginTop:'7px'}}
                    src="https://framerusercontent.com/images/gCJbrCKkKLfRoanWPTRTLPfYseU.png?width=380&height=96"
                  />
                </div>
                <div
                  className="align-items-center card d-flex p-3 px-5 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "auto", width: "auto" }}
                    src="https://framerusercontent.com/images/NEFftzCs9lhf3ej7Gn0nFWIrOH0.png?scale-down-to=512&width=1024&height=283"
                  />
                </div>
                <div
                  className="align-items-center card d-flex p-3 px-5 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "auto", width: "auto" }}
                    src="https://framerusercontent.com/images/tHveiXlnFbCvEkjtq1L34A3CQ.png?scale-down-to=512&width=2560&height=804"
                  />
                </div>
              </div>
            </div>
            <div className="d-flex flex-column gap-1">
              <h5>Web Platforms</h5>
              <div className="d-flex gap-2">
                <div
                  className="align-items-center card d-flex p-3 px-5 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "30px", width: "100px" }}
                    src="https://framerusercontent.com/images/rktYeOQqsLT7h6tBhVCmQr5buBs.png?scale-down-to=512&width=1896&height=636"
                  />
                </div>
                <div
                  className="align-items-center card d-flex p-3 px-5 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "30px", width: "100px" }}
                    src="https://framerusercontent.com/images/RwTE2ygAZHE7IyTpNFQbDwRyhPM.png?scale-down-to=512&width=2130&height=360"
                  />
                </div>
                <div
                  className="align-items-center card d-flex p-3 px-5 magic-shadow border-0"
                  style={{ borderRadius: "10px" }}
                >
                  <img
                    style={{ height: "30px", width: "100px" }}
                    src="https://framerusercontent.com/images/L4AZjkonPBygBYW7gRkbfaSEHtM.png?width=432&height=112"
                  />
                </div>
              </div>
            </div>
          </div>
          <div >
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/Cr9IdCU5o8Q"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>

          </div>
        </div>
      </div>
    </>
  );
}
