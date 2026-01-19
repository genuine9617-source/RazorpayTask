import React from "react";
const cardsData = [
  {
    id: 1,
    testimonial:
      "Magic Checkout has been a fantastic addition to our business. It's been great to see a significant decrease in COD orders and returns. This has not only boosted our revenue but also improved the overall shopping experience for our customers.",
    stats: [
      {
        value: "70%",
        label: "Prepaid order share increased",
      },
      {
        value: "36.36%",
        label: "Reduction in RTO rates",
      },
    ],
    companyName: "Nishay AG",
    role: "Co-found, Jar",
    personName: "Nishay Agarwal",
    personImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    backgroundColor: "linear-gradient(to bottom right, #4dd0e1, #00897b)",
  },
  {
    id: 2,
    testimonial:
      "Streamlining our checkout process was crucial for our luxury brand. The reduction in cart abandonment and improved customer experience has been remarkable. Our team can now focus on what matters most.",
    stats: [
      {
        value: "45%",
        label: "Cart abandonment reduced",
      },
      {
        value: "28%",
        label: "Conversion rate increase",
      },
    ],
    companyName: "Simran",
    role: "Manager, Nappa Dori",
    personName: "Simran",
    personImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    backgroundColor: "linear-gradient(to bottom right, #4fc3f7, #0288d1)",
  },
  {
    id: 3,
    testimonial:
      "The implementation was seamless and the impact was immediate. Our customers appreciate the smooth checkout experience, and we've seen a direct correlation with increased repeat purchases and customer loyalty.",
    stats: [
      {
        value: "52%",
        label: "Repeat purchase rate",
      },
      {
        value: "31%",
        label: "Average order value increase",
      },
    ],
    companyName: "Priya Enterprises",
    role: "CEO, Fashion Forward",
    personName: "Priya Singh",
    personImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=200&h=200&fit=crop",
    backgroundColor: "linear-gradient(to bottom right, #ba68c8, #7b1fa2)",
  },
];

// Flip Card Component
function FlipCard({ card }) {
  const [isFlipped, setIsFlipped] = React.useState(false);

  return (
    <div
      className="flip-card h-100"
      style={{
        perspective: "1200px",
      }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div
        className="flip-card-inner "
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          transition: "transform 0.7s ease-in-out",
          transformStyle: "preserve-3d",
          transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* FRONT SIDE (Image Card) */}
        <div
          className="flip-card-front rounded-3 overflow-hidden"
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
          }}
        >
          {/* Background Image */}
          <img
            src={card.personImage}
            alt={card.personName}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(100%)",
            }}
          />

          {/* 🔵 Blue Gradient Overlay */}
          <div
  style={{
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(to top, #4FB6D6 0%, rgba(79,182,214,0.9) 20%, rgba(79,182,214,0.5) 30%, transparent 80%)",
  }}
/>

          {/* Text Content */}
          <div
            style={{
              position: "absolute",
              bottom: "30px",
              left: "30px",
              right: "30px",
              color: "white",
              zIndex: 2,
            }}
          >
            {/* Heading */}
            <h3
              style={{
                fontSize: "26px",
                fontWeight: "700",
                lineHeight: "1.2",
                marginBottom: "14px",
              }}
            >
              Solving for prepaid adoption & RTO
            </h3>

            {/* Name */}
            <p
              style={{
                fontSize: "18px",
                fontWeight: "600",
                marginBottom: "4px",
              }}
            >
              Nishay AG
            </p>

            {/* Role */}
            <p
              style={{
                fontSize: "14px",
                opacity: 0.9,
                marginBottom: 0,
              }}
            >
              Co-founder, Jar
            </p>
          </div>
        </div>


        {/* BACK SIDE (Content Card) */}
        <div
          className="flip-card-back bg-white p-4 rounded-3"
          style={{
            position: "absolute",
            inset: 0,
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Testimonial */}
          <p className="fs-6 text-dark mb-4">{card.testimonial}</p>

          {/* Stats */}
          <div className="d-flex gap-4 mb-4">
            {card.stats.map((stat, idx) => (
              <div key={idx}>
                <h3
                  className="text-primary fw-bold mb-1"
                  style={{ fontSize: "2rem" }}
                >
                  {stat.value}
                </h3>
                <p className="text-muted small">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Person Info */}
          <div className="d-flex align-items-center gap-3 border-top pt-3">
            <img
              src={card.personImage}
              alt={card.personName}
              className="rounded-circle"
              style={{ width: "45px", height: "45px", objectFit: "cover" }}
            />
            <div>
              <h6 className="mb-0 fw-bold">{card.personName}</h6>
              <p className="text-muted small mb-0">{card.role}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


// Carousel Component
export default function FlipCardCarousel() {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % cardsData.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + cardsData.length) % cardsData.length);
  };

  return (
    <section
      className="py-5"
      style={{ background: "linear-gradient(135deg, #f1f5f9, #e2e8f0)" }}
    >
      <div className="container-lg">
        <div className="row align-items-start gap-5 gap-lg-0">
          {/* Left Section - Title */}
          <div className="col-12 col-lg-4 d-flex flex-column justify-content-center">
            <p className="text-primary fw-bold text-uppercase small letter-spacing-wide mb-3">
              Customer Stories
            </p>
            <span style={{
              marginBottom:'2rem',
              fontSize:'2.5rem',
              marginTop:'3rem',
              fontWeight:700,
              color:'#646768'
            }}>
              The Magic
              <br />
              Worked.
              <br />
              The Numbers
              <br />
              Followed.
            </span>
            <p className="fs-5 text-secondary">
              Leading businesses depend <br/>on us to make in-store payments<br/>
              accurate, fast & delightful.
            </p>
          </div>

          {/* Right Section - Carousel */}
          <div className="col-12 col-lg-8">
            <div style={{ position: "relative" }}>

              {/* Carousel Track */}
              <div style={{ overflow: "hidden" }}>
                <div
                  style={{
                    display: "flex",
                    gap: "20px",
                    transform: `translateX(-${currentIndex * 55}%)`,
                    transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                >
                  {cardsData.map((card) => (
                    <div
                      key={card.id}
                      style={{
                        width: "50%",
                        flexShrink: 0,
                        minHeight: "600px",
                      }}
                    >
                      <FlipCard card={card} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side Arrows */}
              <div
                style={{
                  position: "absolute",
                  right: "-60px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {/* <button
        onClick={prevSlide}
        style={{
          width: "45px",
          height: "45px",
          borderRadius: "50%",
          border: "none",
          background: "#ffffff",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          fontSize: "22px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        ‹
      </button> */}

                <button
                  onClick={nextSlide}
                  style={{
                    width: "45px",
                    height: "45px",
                    borderRadius: "50%",
                    border: "none",
                    background: "#ffffff",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                    fontSize: "22px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  ›
                </button>
              </div>

              {/* Bottom Left Dots */}
              {/* Capsule Dots Indicator */}
              <div
                style={{
                  position: "absolute",
                  bottom: "-35px",
                  left: "0px",
                  background: "#6b7280", // grey capsule
                  padding: "6px 14px",
                  borderRadius: "20px",
                  display: "flex",
                  gap: "6px",
                  alignItems: "center",
                  justifyContent: 'center',
                  marginLeft: '24rem'
                }}
              >
                {cardsData.map((_, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      backgroundColor: idx === currentIndex ? "#ffffff" : "rgba(255,255,255,0.5)",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                      padding: '5px'
                    }}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
