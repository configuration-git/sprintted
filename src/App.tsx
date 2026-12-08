

import { useState, useEffect } from 'react';

import './App.css';
import { services } from './services';

function App() {
 const carouselServices = services.filter((item) => ![11, 12, 13].includes(item.id));
 const [showServices, setShowServices] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(() => {
    if (window.innerWidth <= 500) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  });

  useEffect(() => {
    const handleResize = () => {
      const count =
        window.innerWidth <= 500 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
      setVisibleCount(count);
      // setSlideIndex((prev) => Math.min(prev, Math.max(0, services.length - count)));
      setSlideIndex((prev) => Math.min(prev, Math.max(0, carouselServices.length - count)));

    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  // Return to Home Page
  const handleHome = () => {
    setShowServices(false);
    setSelectedService(null);
    setSlideIndex(0);
  };

  // Open Services Page
  const handleServices = () => {
    setShowServices(true);
    setSelectedService(null);
    setSlideIndex(0);
  };

  // Open Selected Service Details
  // const handleReadMore = (
  //   e: React.MouseEvent<HTMLAnchorElement>,
  //   serviceId: number
  // ) => {
  //   e.preventDefault();
  //   setSelectedService(serviceId);
  //   window.scrollTo({ top: 0, behavior: 'smooth' });
  // };
  const handleReadMore = (e: React.MouseEvent<HTMLAnchorElement>, serviceId: number) => {
    e.preventDefault();
    setShowServices(true);
    setSelectedService(serviceId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Return to Services Page
  const handleBackToServices = () => {
    setSelectedService(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Find selected service
  const service = services.find((item) => item.id === selectedService);

  return (
    <div className="page-wrapper">
      {/* Top Header */}
      <header className="navbar">
        <a
          href="#home"
          className="logo"
          onClick={(e) => {
            e.preventDefault();
            handleHome();
          }}
        >
          sprinted
        </a>

        <nav className="nav-links">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleServices();
            }}
          >
            Services
          </a>
          <a href="#industries" onClick={(e) => handleReadMore(e, 13)}>Industries</a>
       
          <a href="#why-choose-us" onClick={(e) => handleReadMore(e, 11)}>Why choose us</a>
          
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Main Content */}
      <main
        key={
          !showServices
            ? 'home'
            : selectedService !== null
            ? `service-${selectedService}`
            : 'services'
        }
        className="main-container fade-in"
      >
        {/* HOME PAGE */}
        {!showServices ? (
          <>
            <section className="home-hero-box">
              <span>Home image</span>
            </section>

            <section className="about-section">
              <div className="about-heading">
                <h2>About sprinted</h2>
              </div>

              <div className="about-content">
                <p>
                  sprinted is a business solution provider for all
                  single-color (monochrome or b/w) printing needs for companies.
                  Started with the aim of providing rapid printing services to
                  reduce the time between printing and delivery. We follow a
                  customer-centric approach. This approach leads us to create a
                  print service that functions and delivers 24/7, 365 days a
                  year. Please check our service section to help us to serve you
                  with our services.
                </p>

                <p className="from-label">From sprinted</p>

                <p>
                  Discover printing solutions tailored to your requirements,
                  whether it&apos;s a quick print or a large-scale order. We bring
                  together flexibility, efficiency, and attention to detail to
                  ensure every order is handled with care.
                </p>

                <a
                  href="#our-services"
                  className="our-services-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleServices();
                  }}
                >
                  Our Services
                </a>
              </div>
            </section>
          </>
                ) : selectedService !== null && service ? (
          /* INDIVIDUAL SERVICE DETAILS PAGE (Matches About Section Layout) */
          <>
        <section className={`hero-banner ${service.image ? 'hero-banner--has-image' : ''}`}>
  {service.image ? (
    <img
      src={service.image}
      alt={service.title}
      className="hero-service-img"
    />
  ) : (
    <>
      <span className="hero-tag">{service.title}</span>
      <h1 className="hero-title">{service.title}</h1>
      <p className="hero-subtitle">{service.description}</p>
    </>
  )}
</section>



            <section className="about-section">
              <div className="about-heading">
                <h2>{service.title}</h2>
              </div>

              <div className="about-content">
                {/* {service.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))} */}
{service.content.map((paragraph, index) =>
  paragraph.trim().startsWith('.') ? (
    <ul key={index} className="bullet-list">
      <li>{paragraph.trim().replace(/^\.\s*/, '')}</li>
    </ul>
  ) : (
    <p key={index}>{paragraph}</p>
  )
)}

                <a
                  href="#our-services"
                  className="our-services-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBackToServices();
                  }}
                >
                  Our Services
                </a>
              </div>
            </section>
          </>
        ) : (

          /* SERVICES PAGE */
          <>
            {/* Hero Banner */}
            <section className="hero-banner">
              <span className="hero-tag">Mailroom Management</span>
              <h1 className="hero-title">Your Mailroom. Managed. Simplified.</h1>
              <p className="hero-subtitle">
                Streamline your business mailroom with reliable, efficient, and
                hassle-free mailroom management services.
              </p>
            </section>

            {/* Services Carousel */}
            <section className="carousel-section">
              {/* Calculate the maximum valid slide index safely */}
{(() => {
  const maxIndex = Math.max(0, carouselServices.length - visibleCount);

  return (
    <div className="carousel-controls">
      {/* Previous Arrow Button */}
      <button
        type="button"
        onClick={() => setSlideIndex((prev) => Math.max(0, prev - 1))}
        disabled={slideIndex <= 0}
        aria-label="Previous"
      >
        &larr;
      </button>

      {/* Next Arrow Button */}
      <button
        type="button"
        onClick={() => setSlideIndex((prev) => Math.min(maxIndex, prev + 1))}
        disabled={slideIndex >= maxIndex}
        aria-label="Next"
      >
        &rarr;
      </button>
    </div>
  );
})()}


              <div className="carousel-viewport">
                 {/* Carousel Track */}
  <div
    className="carousel-track"
    style={{
      transform: `translateX(calc(-${slideIndex} * ((100% + 32px) / ${visibleCount})))`,
    }}
  >

                  {/* {services.map((item) => ( */}
                  {carouselServices.map((item) => (

  <div key={item.id} className="service-card">
    <div className="service-thumb">
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          className="service-thumb-img"
        />
      )}
    </div>
    <div className="service-info">
      <h3>{item.title}</h3>
      <a
        href={`#service-${item.id}`}
        onClick={(e) => handleReadMore(e, item.id)}
      >
        Read More &gt;
      </a>
    </div>
  </div>
))}

                </div>
              </div>
            </section>

            {/* Service Description */}
            <section className="details-section">
              <div className="details-text">
                <p>
                  We manage the collection, sorting, processing, and distribution
                  of business mail and documents, ensuring smooth and reliable
                  operations.
                </p>
                <p>
                  Our mailroom management solutions help businesses organize
                  their correspondence, maintain accuracy, and ensure prompt
                  delivery. From handling incoming and outgoing mail to managing
                  document flow, we focus on providing a seamless and
                  well-organized process that saves valuable time, reduces
                  manual effort, and improves overall productivity.
                </p>
              </div>
              <div className="details-image-box" />
            </section>
          </>
        )}
      </main>

      {/* Dark Gray Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div>
            <a href="#terms" onClick={(e) => handleReadMore(e, 12)} className="footer-link">
              Terms &amp; Conditions
            </a>
          </div>
          <div>
            <p>Aditi lyra, Phase 1,</p>
            <p>Keliamman Kovil Street,</p>
            <p>Kelambakkam</p>
          </div>
          <div className="footer-contact">
            <p>+91 97897 10958</p>
            <p>printed@sprinted.co.in</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
