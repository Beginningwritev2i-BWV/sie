import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const heroSlides = [
  {
    image: "/images/home-slide-1.png",
    label: "WELCOME TO SHIV AURA INFINITY",
    title: "A New Perspective on Modern Living.",
    description:
      "Discover a lifestyle ecosystem bringing together fashion, beauty, cosmetics, wellness and meaningful opportunities.",
    button: "EXPLORE OUR STORY",
    link: "/about",
  },
  {
    image: "/images/home-slide-2.png",
    label: "OUR LIFESTYLE COLLECTION",
    title: "Style. Beauty. Everyday Living.",
    description:
      "Explore our vision across fashion, personal care, beauty and lifestyle products.",
    button: "DISCOVER OUR WORLD",
    link: "/about",
  },
  {
    image: "/images/home-slide-3.png",
    label: "OUR BUSINESS VISION",
    title: "Built on Trust. Driven by Vision.",
    description:
      "We bring traditional values of trust and quality together with modern digital commerce.",
    button: "KNOW MORE ABOUT US",
    link: "/about",
  },
  {
    image: "/images/home-slide-4.png",
    label: "GROW WITH US",
    title: "Your Ambition. Your Possibilities.",
    description:
      "Explore opportunities for independent sellers, business partners and digital creators.",
    button: "EXPLORE OPPORTUNITIES",
    link: "/career",
  },
  {
    image: "/images/home-slide-5.png",
    label: "SHIV AURA INFINITY",
    title: "More Than Products. A Vision for Tomorrow.",
    description:
      "Creating meaningful connections between people, products and possibilities.",
    button: "CONNECT WITH US",
    link: "/contact",
  },
];

const brands = [
  {
    name: "KingShade",
    category: "GARMENTS & ACCESSORIES",
    tagline: "Style That Defines You",
    description:
      "Discover KingShade, a fashion-focused brand showcasing garments and contemporary style. Explore its featured collection and connect with SHIV AURA INFINITY for enquiries.",
    image: "/images/kingshade.jpg",
    label: "FASHION COLLECTION",
    number: "01",
  },
  {
    name: "Ananta Glow",
    category: "COSMETICS & PERSONAL CARE",
    tagline: "Purity. Care. Confidence.",
    description:
      "Discover Ananta Glow and its Haldi Chandan Hand Wash, bringing traditional ingredient inspiration into everyday personal care.",
    image: "/images/ananta-glow.jpg",
    label: "PERSONAL CARE",
    number: "02",
  },
  {
  name: "Matrikka",
  category: "WOMEN'S FASHION & BEAUTY",
  tagline: "Elegance. Beauty. Confidence.",
  description:
    "Explore Matrikka, a brand celebrating modern women through fashion, beauty, personal care and lifestyle essentials designed to inspire confidence and individuality.",
  image: "/images/matrikka.jpg",
  label: "WOMEN'S COLLECTION",
  number: "03",
},
{
  name: "Trivora",
  category: "AYURVEDIC & WELLNESS",
  tagline: "Nature. Tradition. Wellness.",
  description:
    "Discover Trivora, bringing the wisdom of Ayurveda and the goodness of nature together through wellness, herbal care and traditional lifestyle solutions.",
  image: "/images/trivora.jpeg",
  label: "AYURVEDIC WELLNESS",
  number: "04",
},

];

const categories = [
  {
    number: "01",
    title: "Fashion & Garments",
    description:
      "Explore fashion-focused collections and garments that express personal style.",
    detail: "STYLE AND EXPRESSION",
  },
  {
    number: "02",
    title: "Beauty & Cosmetics",
    description:
      "Discover beauty and cosmetic products as part of a modern lifestyle.",
    detail: "BEAUTY AND CONFIDENCE",
  },
  {
    number: "03",
    title: "Wellness & Care",
    description:
      "Explore everyday care and wellness-focused lifestyle categories.",
    detail: "EVERYDAY WELLBEING",
  },
  {
    number: "04",
    title: "Lifestyle Products",
    description:
      "Bring together products and ideas that complement modern living.",
    detail: "MODERN LIVING",
  },
];

const principles = [
  {
    number: "01",
    title: "Curated Selection",
    description:
      "We focus on thoughtful product selection across fashion, beauty and lifestyle categories, with quality, style and value in mind.",
  },
  {
    number: "02",
    title: "Customer First",
    description:
      "We believe that customer needs, clear communication and satisfaction should remain central to every relationship.",
  },
  {
    number: "03",
    title: "Empowering Community",
    description:
      "We believe in creating meaningful opportunities for independent sellers, business partners and digital creators.",
  },
  {
    number: "04",
    title: "Ethical & Transparent",
    description:
      "Honesty, transparency and responsible communication form the foundation of long-term relationships.",
  },
];

const opportunities = [
  {
    number: "01",
    title: "Independent Sellers",
    description:
      "Explore the possibility of connecting with the lifestyle ecosystem and developing your own entrepreneurial journey.",
    link: "/career",
  },
  {
    number: "02",
    title: "Business Partners",
    description:
      "Build meaningful professional connections and explore potential business collaboration opportunities.",
    link: "/career",
  },
  {
    number: "03",
    title: "Digital Creators",
    description:
      "Bring your creativity, content ideas and digital skills into a lifestyle-focused business ecosystem.",
    link: "/career",
  },
];

const faqs = [
  {
    question: "What is SHIV AURA INFINITY?",
    answer:
      "SHIV AURA INFINITY is a modern lifestyle brand specializing in fashion, beauty, cosmetics, wellness and lifestyle products. It also aims to create meaningful earning opportunities.",
  },
  {
    question: "Which brands are featured on this website?",
    answer:
      "The current featured brand showcase includes KingShade and Ananta Glow.",
  },
  {
    question: "How can I enquire about a brand or product?",
    answer:
      "You can visit the Contact page and send an enquiry regarding the featured brands, products or general business information.",
  },
  {
    question: "Can I explore business opportunities?",
    answer:
      "Yes. Visit the Career page to learn about the opportunity categories for independent sellers, business partners and digital creators. These are opportunity categories, not a list of confirmed vacancies.",
  },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length);
  };

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + heroSlides.length) % heroSlides.length
    );
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const currentSlide = heroSlides[activeSlide];

  return (
    <div className="sai-home">

      {/* HERO SLIDER */}
      <section className="sai-full-hero">
        <div
          className="sai-full-hero-image"
          key={currentSlide.image}
          style={{
            backgroundImage: `url("${currentSlide.image}")`,
          }}
        />

        <div className="sai-full-hero-overlay" />

        <div className="sai-full-hero-content">
          <span className="sai-full-hero-label">
            {currentSlide.label}
          </span>

          <h1>
            SHIV AURA <span>INFINITY</span>
          </h1>

          <div className="sai-full-hero-line" />

          <h2>{currentSlide.title}</h2>

          <p>{currentSlide.description}</p>

          <div className="sai-full-hero-buttons">
            <Link to={currentSlide.link} className="sai-full-hero-btn">
              {currentSlide.button} <span>↗</span>
            </Link>

            <Link to="/contact" className="sai-full-hero-text-link">
              GET IN TOUCH
            </Link>
          </div>
        </div>

        <div className="sai-full-hero-bottom">
          <div className="sai-full-hero-dots">
            {heroSlides.map((slide, index) => (
              <button
                type="button"
                key={slide.image}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div className="sai-full-hero-count">
            0{activeSlide + 1} / 0{heroSlides.length}
          </div>

          <div className="sai-full-hero-arrows">
            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous slide"
            >
              ←
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </div>
      </section>

      
      {/* BRAND SHOWCASE */}
      <section className="sai-brands">
        <div className="sai-section-heading">
          <div>
            <span className="sai-eyebrow">02 / OUR BRAND COLLECTION</span>
            <h2>
              Discover Our
              <br />
              <span>Featured Brands.</span>
            </h2>
          </div>

          <p>
            Every brand has its own identity. Explore the featured
            names that are part of the SHIV AURA INFINITY ecosystem.
          </p>
        </div>

        <div className="sai-brand-grid">
          {brands.map((brand) => (
            <article className="sai-brand-card" key={brand.number}>
              <div className="sai-brand-image">
                <img src={brand.image} alt={brand.name} />

                <span className="sai-image-label">
                  {brand.label}
                </span>

                <span className="sai-image-number">
                  {brand.number}
                </span>
              </div>

              <div className="sai-brand-info">
                <div className="sai-brand-meta">
                  <span>{brand.category}</span>
                  <span>SAI COLLECTION</span>
                </div>

                <h3>{brand.name}</h3>
                <h4>{brand.tagline}</h4>
                <p>{brand.description}</p>

                <Link to="/contact" className="sai-text-link">
                  BRAND ENQUIRY <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="sai-brand-footer">
          <span>OUR BRANDS, OUR SHARED VISION.</span>
          <Link to="/contact">ENQUIRE WITH US ↗</Link>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="sai-categories">
        <div className="sai-category-heading">
          <span className="sai-eyebrow">03 / EXPLORE OUR WORLD</span>

          <h2>
            Everything Around
            <br />
            <span>Modern Living.</span>
          </h2>

          <p>
            Our lifestyle vision brings together multiple categories
            under one ecosystem, offering a broader perspective on
            everyday products and experiences.
          </p>

          <Link to="/about" className="sai-text-link">
            LEARN ABOUT US <span>↗</span>
          </Link>
        </div>

        <div className="sai-category-list">
          {categories.map((category) => (
            <article className="sai-category-item" key={category.number}>
              <span className="sai-category-number">
                {category.number}
              </span>

              <div className="sai-category-detail-wrap">
                <span className="sai-category-detail">
                  {category.detail}
                </span>
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <span className="sai-category-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      {/* DIFFERENTIATORS */}
      <section className="sai-difference">
        <div className="sai-section-heading">
          <div>
            <span className="sai-eyebrow">04 / WHAT MAKES US DIFFERENT</span>
            <h2>
              Our Approach.
              <br />
              <span>Our Principles.</span>
            </h2>
          </div>

          <p>
            The values that guide our thinking, our relationships
            and our vision for the future.
          </p>
        </div>

        <div className="sai-principles-grid">
          {principles.map((item) => (
            <article className="sai-principle-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="sai-principle-line" />
            </article>
          ))}
        </div>
      </section>

      {/* CUSTOMER FIRST */}
      <section className="sai-customer">
        <div className="sai-customer-heading">
          <span className="sai-eyebrow">05 / THE WAY WE THINK</span>
          <h2>
            People at the
            <br />
            <span>Heart of Everything.</span>
          </h2>
        </div>

        <div className="sai-customer-content">
          <p>
            We believe that a meaningful lifestyle ecosystem is
            built through more than products alone. It is built
            through trust, transparent communication, thoughtful
            choices and lasting relationships.
          </p>

          <p>
            From customers exploring lifestyle products to
            individuals discovering entrepreneurial possibilities,
            our philosophy is centred around people and their
            aspirations.
          </p>

          <Link to="/about" className="sai-text-link">
            OUR CUSTOMER-FIRST APPROACH <span>↗</span>
          </Link>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="sai-opportunities">
        <div className="sai-section-heading">
          <div>
            <span className="sai-eyebrow">06 / GROW WITH US</span>
            <h2>
              Your Ambition.
              <br />
              <span>Your Possibilities.</span>
            </h2>
          </div>

          <p>
            Explore different ways to connect with our business
            ecosystem and take your next step.
          </p>
        </div>

        <div className="sai-opportunity-grid">
          {opportunities.map((item) => (
            <article className="sai-opportunity-card" key={item.number}>
              <span>{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <Link to={item.link} className="sai-text-link">
                EXPLORE MORE <span>↗</span>
              </Link>
            </article>
          ))}
        </div>

        <div className="sai-opportunity-bottom">
          <p>
            Interested in exploring an opportunity or discussing
            a potential collaboration?
          </p>

          <Link to="/career" className="sai-btn sai-btn-primary">
            VISIT CAREER PAGE <span>↗</span>
          </Link>
        </div>
      </section>

      {/* VISION */}
      <section className="sai-vision">
        <span className="sai-eyebrow">07 / OUR VISION</span>

        <h2>
          Building a Lifestyle
          <br />
          <span>Ecosystem for Tomorrow.</span>
        </h2>

        <p>
          Our vision is to become one of India's most loved and
          trusted lifestyle ecosystems, where customers discover
          meaningful products, entrepreneurs explore fair
          opportunities and brands connect with genuine audiences.
        </p>

        <Link to="/about" className="sai-btn sai-btn-light">
          EXPLORE OUR VISION <span>↗</span>
        </Link>
      </section>

      {/* OUR STORY */}
      <section className="sai-story">
        <div className="sai-story-left">
          <span className="sai-eyebrow">08 / OUR ORIGIN</span>
          <span className="sai-story-location">DEHRADUN · INDIA</span>
        </div>

        <div className="sai-story-content">
          <h2>
            Indian Values.
            <br />
            <span>Modern Vision.</span>
          </h2>

          <p>
            Born in Dehradun, SHIV AURA INFINITY brings traditional
            Indian values of trust and quality together with modern
            digital commerce.
          </p>

          <p>
            We believe everyone deserves lifestyle-enhancing
            products and opportunities to grow financially.
            Our journey is guided by a vision to build meaningful
            connections between people, products and possibilities.
          </p>

          <Link to="/about" className="sai-text-link">
            READ OUR COMPLETE STORY <span>↗</span>
          </Link>
        </div>
      </section>


      {/* OUR COMMITMENT */}
      <section className="sai-difference">
        <div className="sai-section-heading">
          <div>
            <span className="sai-eyebrow">09 / OUR COMMITMENT</span>
            <h2>
              More Than a Promise.
              <br />
              <span>A Way of Working.</span>
            </h2>
          </div>
          <p>
            The experience we want to create is shaped by the way we
            communicate, the choices we make and the relationships we build.
          </p>
        </div>

        <div className="sai-principles-grid">
          <article className="sai-principle-card">
            <span>01</span>
            <h3>Thoughtful Choices</h3>
            <p>
              We believe that products should have a meaningful place in
              everyday life. Our approach is centred on relevance, usefulness,
              style and value.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>02</span>
            <h3>Clear Communication</h3>
            <p>
              Strong relationships begin with honest conversations. We value
              clarity, helpful information and respectful communication at
              every stage.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>03</span>
            <h3>Long-Term Relationships</h3>
            <p>
              We look beyond a single interaction and believe in building
              connections through trust, consistency and mutual understanding.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>04</span>
            <h3>Responsible Growth</h3>
            <p>
              We believe growth should be supported by transparency, realistic
              expectations and opportunities that people can explore with
              confidence.
            </p>
            <div className="sai-principle-line" />
          </article>
        </div>
      </section>

      {/* OUR ECOSYSTEM */}
      <section className="sai-categories">
        <div className="sai-category-heading">
          <span className="sai-eyebrow">10 / ONE CONNECTED ECOSYSTEM</span>
          <h2>
            Different Journeys.
            <br />
            <span>Shared Possibilities.</span>
          </h2>
          <p>
            A lifestyle ecosystem brings different people and perspectives
            together. Customers, brands and aspiring entrepreneurs each have
            their own goals, and meaningful connections can create room for
            everyone to move forward.
          </p>
          <Link to="/about" className="sai-text-link">
            UNDERSTAND OUR APPROACH <span>↗</span>
          </Link>
        </div>

        <div className="sai-category-list">
          <article className="sai-category-item">
            <span className="sai-category-number">01</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">FOR CUSTOMERS</span>
              <h3>Discover Everyday Choices</h3>
              <p>
                Explore lifestyle-focused categories and featured brands
                through a platform built around thoughtful choices and
                customer-first values.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>

          <article className="sai-category-item">
            <span className="sai-category-number">02</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">FOR BRANDS</span>
              <h3>Build Meaningful Connections</h3>
              <p>
                We believe in the value of brand identity, clear storytelling
                and connecting products with people who may find them relevant.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>

          <article className="sai-category-item">
            <span className="sai-category-number">03</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">FOR ENTREPRENEURS</span>
              <h3>Explore New Possibilities</h3>
              <p>
                Independent sellers, business partners and digital creators
                can learn more about the opportunity categories connected
                with our wider vision.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>
        </div>
      </section>

      {/* THE WAY FORWARD */}
      <section className="sai-customer">
        <div className="sai-customer-heading">
          <span className="sai-eyebrow">11 / THE WAY FORWARD</span>
          <h2>
            Growing with
            <br />
            <span>Purpose and Perspective.</span>
          </h2>
        </div>

        <div className="sai-customer-content">
          <p>
            The world of lifestyle and digital commerce continues to evolve.
            We see this as an opportunity to keep learning, understand changing
            needs and remain thoughtful about the experiences we aim to create.
          </p>

          <p>
            Our direction is guided by a simple belief: lasting progress comes
            from trust, meaningful relationships and a willingness to improve.
            We want every connection with SHIV AURA INFINITY to reflect these
            values.
          </p>

          <p>
            Whether someone visits to explore a featured brand, learn about our
            approach or enquire about a possible collaboration, we want the
            journey to feel clear, welcoming and purposeful.
          </p>

          <Link to="/contact" className="sai-text-link">
            START A CONVERSATION <span>↗</span>
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="sai-faq">
        <div className="sai-faq-heading">
          <span className="sai-eyebrow">12 / QUICK INFORMATION</span>

          <h2>
            Frequently Asked
            <br />
            <span>Questions.</span>
          </h2>

          <p>
            A few helpful details about our lifestyle ecosystem
            and how to connect with us.
          </p>

          <Link to="/contact" className="sai-text-link">
            HAVE MORE QUESTIONS? <span>↗</span>
          </Link>
        </div>

        <div className="sai-faq-list">
          {faqs.map((faq, index) => (
            <details className="sai-faq-item" key={faq.question}>
              <summary>
                <span>0{index + 1}</span>
                {faq.question}
                <b>+</b>
              </summary>

              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* FINAL MESSAGE */}
      <section className="sai-message">
        <span className="sai-eyebrow">
          13 / THE SHIV AURA INFINITY PHILOSOPHY
        </span>

        <h2>
          We Don't Just Sell Products.
          <br />
          <span>We Believe in Possibilities.</span>
        </h2>

        <p>
          We help people explore lifestyle choices and build
          their future through meaningful opportunities.
        </p>
      </section>

      {/* OUR BELIEFS */}
      <section className="sai-difference">
        <div className="sai-section-heading">
          <div>
            <span className="sai-eyebrow">14 / WHAT WE BELIEVE IN</span>
            <h2>
              A Thoughtful Approach.
              <br />
              <span>For Everyday Living.</span>
            </h2>
          </div>
          <p>
            Our beliefs shape how we look at products, people and
            possibilities. They remind us to keep the bigger picture
            in mind while building meaningful connections.
          </p>
        </div>

        <div className="sai-principles-grid">
          <article className="sai-principle-card">
            <span>01</span>
            <h3>Quality in Perspective</h3>
            <p>
              We believe quality should be considered with care and
              thoughtful attention. It is an important part of creating
              confidence in the choices people make.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>02</span>
            <h3>Style with Purpose</h3>
            <p>
              Personal style and everyday preferences are different for
              everyone. We value a broad lifestyle perspective that makes
              room for individual expression.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>03</span>
            <h3>People and Possibilities</h3>
            <p>
              Every person brings a different aspiration and point of view.
              We believe respectful connections can help people discover
              possibilities worth exploring.
            </p>
            <div className="sai-principle-line" />
          </article>

          <article className="sai-principle-card">
            <span>04</span>
            <h3>Progress through Learning</h3>
            <p>
              A modern business environment keeps changing. Staying curious,
              listening carefully and learning continuously are important
              parts of moving forward.
            </p>
            <div className="sai-principle-line" />
          </article>
        </div>
      </section>

      {/* EVERYDAY LIFESTYLE */}
      <section className="sai-categories">
        <div className="sai-category-heading">
          <span className="sai-eyebrow">15 / A PART OF EVERYDAY LIFE</span>
          <h2>
            Little Details.
            <br />
            <span>Meaningful Choices.</span>
          </h2>
          <p>
            Lifestyle is made up of the choices we make every day. From
            personal style to care and wellbeing, each category reflects
            a different part of how people express themselves and live.
          </p>
          <Link to="/about" className="sai-text-link">
            DISCOVER OUR STORY <span>↗</span>
          </Link>
        </div>

        <div className="sai-category-list">
          <article className="sai-category-item">
            <span className="sai-category-number">01</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">PERSONAL STYLE</span>
              <h3>Express Who You Are</h3>
              <p>
                Fashion can be a way to reflect personality, preferences
                and confidence. We recognise the role of style in modern
                everyday living.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>

          <article className="sai-category-item">
            <span className="sai-category-number">02</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">PERSONAL CARE</span>
              <h3>Make Space for Care</h3>
              <p>
                Everyday care is personal. We value products and choices
                that people can explore as part of their individual routines.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>

          <article className="sai-category-item">
            <span className="sai-category-number">03</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">WELLNESS AND BALANCE</span>
              <h3>Think Beyond the Ordinary</h3>
              <p>
                A balanced lifestyle means different things to different
                people. Our wider vision includes wellness as an important
                part of modern living.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>

          <article className="sai-category-item">
            <span className="sai-category-number">04</span>
            <div className="sai-category-detail-wrap">
              <span className="sai-category-detail">LIFESTYLE AND LIVING</span>
              <h3>Find Your Everyday Rhythm</h3>
              <p>
                The things we choose for everyday life can reflect our
                interests, needs and the way we want to experience the world.
              </p>
            </div>
            <span className="sai-category-arrow">↗</span>
          </article>
        </div>
      </section>

      {/* CONNECT WITH SHIV AURA INFINITY */}
      <section className="sai-story">
        <div className="sai-story-left">
          <span className="sai-eyebrow">16 / CONNECT WITH US</span>
          <span className="sai-story-location">PEOPLE · IDEAS · POSSIBILITIES</span>
        </div>

        <div className="sai-story-content">
          <h2>
            Every Connection.
            <br />
            <span>A New Possibility.</span>
          </h2>

          <p>
            A question about a featured brand, an idea for collaboration
            or an interest in learning more about our work can be the start
            of a meaningful conversation.
          </p>

          <p>
            We welcome people to explore the website, understand the vision
            of SHIV AURA INFINITY and reach out when they would like to know
            more. Clear conversations help create better understanding.
          </p>

          <Link to="/contact" className="sai-text-link">
            CONTACT SHIV AURA INFINITY <span>↗</span>
          </Link>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="sai-contact">
        <span className="sai-eyebrow">LET'S START A CONVERSATION</span>

        <h2>
          Be Part of Our
          <br />
          <span>Journey.</span>
        </h2>

        <p>
          Have a business enquiry, collaboration idea or general
          question? We would be glad to hear from you.
        </p>

        <div className="sai-contact-actions">
          <Link to="/contact" className="sai-btn sai-btn-primary">
            GET IN TOUCH <span>↗</span>
          </Link>

          <Link to="/about" className="sai-contact-secondary">
            KNOW MORE ABOUT US
          </Link>
        </div>
      </section>
    </div>
  );
}