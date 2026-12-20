import { Link } from "react-router-dom";

const opportunities = [
  {
  number: "01",
  title: "Logistics Executive",
  category: "Logistics & Supply Chain",
  description:
    "Support logistics operations, shipment coordination and delivery management to help ensure smooth and timely movement of products.",
  responsibilities: [
    "Coordinate product dispatch and delivery activities.",
    "Track shipments and maintain delivery records.",
    "Communicate with logistics partners and delivery teams.",
    "Monitor order movement and report delivery-related issues."
  ],
  skills:
    "Coordination, time management, basic computer knowledge and problem-solving skills."
},
  {
    number: "02",
    title: "Brand Associate",
    category: "Brand & Marketing",
    description:
      "Contribute to brand development and help communicate the identity, values and product information of SHIV AURA INFINITY and its associated brands.",
    responsibilities: [
      "Assist with brand-related activities and coordination.",
      "Support product information and brand presentation.",
      "Help maintain consistent brand communication."
    ],
    skills: "Creativity, presentation skills and interest in branding."
  },
  {
    number: "03",
    title: "Invoice Checking Executive",
    category: "Accounts Support",
    description:
      "Assist with invoice verification and documentation by checking invoice details, amounts and relevant records for accuracy.",
    responsibilities: [
      "Review invoices and supporting documents.",
      "Identify missing or inconsistent information.",
      "Maintain organised invoice records."
    ],
    skills: "Attention to detail, basic computer knowledge and accuracy."
  },
  {
    number: "04",
    title: "Management & Operations Executive",
    category: "Management",
    description:
      "Support day-to-day business operations, task coordination and administrative activities to help maintain organised workflows.",
    responsibilities: [
      "Coordinate routine operational activities.",
      "Maintain records and follow-up on assigned tasks.",
      "Support team coordination and administrative work."
    ],
    skills: "Organisation, responsibility and problem-solving skills."
  },
  {
    number: "05",
    title: "Quality Checking Executive",
    category: "Quality Control",
    description:
      "Assist in checking product information, packaging details and quality-related records to support consistent standards.",
    responsibilities: [
      "Check product details and relevant records.",
      "Identify visible discrepancies or errors.",
      "Maintain quality-check documentation."
    ],
    skills: "Observation, accuracy and a quality-focused approach."
  },
  {
    number: "06",
    title: "Data Entry Operator",
    category: "Data & Documentation",
    description:
      "Maintain and update business information, product records and documents with accuracy and proper organisation.",
    responsibilities: [
      "Enter and update information in digital records.",
      "Maintain organised spreadsheets and documents.",
      "Review entries for accuracy and completeness."
    ],
    skills: "Basic computer knowledge, typing and spreadsheet skills."
  },
  {
    number: "07",
    title: "Sales & Business Partners",
    category: "Business Development",
    description:
      "Explore business collaboration opportunities and help connect customers with fashion, beauty, wellness and lifestyle products.",
    responsibilities: [
      "Explore customer and business connections.",
      "Support product awareness and relationship building.",
      "Coordinate potential business opportunities."
    ],
    skills: "Communication, relationship building and business interest."
  },
  {
    number: "08",
    title: "Digital Content Creators",
    category: "Digital & Creative",
    description:
      "Create engaging digital content around fashion, beauty, cosmetics, wellness and lifestyle categories.",
    responsibilities: [
      "Develop creative content concepts.",
      "Support digital brand communication.",
      "Create relevant product and lifestyle content."
    ],
    skills: "Creativity, content creation and social media knowledge."
  },
  {
    number: "09",
    title: "Distributor Management",
    category: "Distributor Management Opportunity",
    description:
      "Explore Distributor Management opportunities by introducing lifestyle product categories to customers and developing your own business journey.",
    responsibilities: [
      "Build customer relationships.",
      "Introduce relevant product categories.",
      "Explore Distributor Management ."
    ],
    skills: "Communication, initiative and customer engagement."
  }
];

export default function Career() {
  return (
    <div className="career-page">

      {/* Hero */}
      <section className="career-hero">
        <div className="container">
          <span className="career-label">CAREERS & OPPORTUNITIES</span>
          <h1>
            Build Your Future.
            <br />
            <span>Grow With Us.</span>
          </h1>
          <p>
            Discover professional role opportunities and business
            collaborations with the SHIV AURA INFINITY ecosystem.
          </p>
          <Link to="/contact" className="career-hero-btn">
            Explore Opportunities <span>↗</span>
          </Link>
        </div>
      </section>

      {/* Introduction */}
      <section className="career-intro section-padding">
        <div className="container career-intro-grid">
          <div>
            <span className="section-label">YOUR JOURNEY STARTS HERE</span>
            <h2>Be Part of Something That Moves Forward.</h2>
          </div>

          <div>
            <p>
              At SHIV AURA INFINITY, we believe growth begins with
              people, ideas and opportunities. We aim to build a
              lifestyle ecosystem supported by responsible people
              and organised business operations.
            </p>
            <p>
              From communication and brand coordination to
              documentation, quality checking and business development,
              explore the role profiles that may match your interests
              and professional skills.
            </p>
          </div>
        </div>
      </section>

      {/* Job Roles */}
      <section className="career-opportunities section-padding">
        <div className="container">
          <div className="career-section-heading">
            <span className="section-label">CAREER ROLE PROFILES</span>
            <h2>Explore Roles & Opportunities</h2>
            <p>
              Discover different functional areas and responsibilities
              within our business ecosystem.
            </p>
          </div>

          <div className="career-opportunity-grid">
            {opportunities.map((item) => (
              <article className="career-card" key={item.number}>
                <span className="career-card-number">{item.number}</span>

                <span className="career-role-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <div className="career-role-details">
                  <h4>Key Responsibilities</h4>
                  <ul>
                    {item.responsibilities.map((task, index) => (
                      <li key={index}>{task}</li>
                    ))}
                  </ul>

                  <h4>Skills & Strengths</h4>
                  <p>{item.skills}</p>
                </div>

                <Link to="/contact">
                  Enquire About This Role <span>↗</span>
                </Link>
              </article>
            ))}
          </div>

          <p className="career-disclaimer">
            Note: These are role profiles and opportunity areas, not
            confirmation of currently open vacancies. Availability,
            eligibility and selection details will be shared upon enquiry.
          </p>
        </div>
      </section>

      {/* Work Culture */}
      <section className="career-culture section-padding">
        <div className="container career-culture-grid">
          <div className="career-culture-image">
            <div className="career-image-placeholder">
              <span>SHIV AURA INFINITY</span>
              <h3>Ideas. Responsibility. Growth.</h3>
            </div>
          </div>

          <div className="career-culture-content">
            <span className="section-label">OUR APPROACH</span>
            <h2>Growth Through Ideas, Trust and Collaboration.</h2>
            <p>
              We believe meaningful progress comes from a culture
              of transparency, responsibility and continuous learning.
            </p>

            <ul>
              <li>Respect for ideas and individual contributions</li>
              <li>Focus on quality and customer satisfaction</li>
              <li>Transparent and responsible business practices</li>
              <li>Opportunities to explore new possibilities</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Join */}
      <section className="career-why section-padding">
        <div className="container">
          <span className="section-label">WHY CONNECT WITH US</span>
          <h2>Let's Create Possibilities Together.</h2>

          <div className="career-why-grid">
            <div>
              <span>01</span>
              <h3>Explore Potential</h3>
              <p>
                Discover roles and opportunities that match your
                interests and professional strengths.
              </p>
            </div>

            <div>
              <span>02</span>
              <h3>Build Connections</h3>
              <p>
                Connect with people who believe in collaboration
                and responsible growth.
              </p>
            </div>

            <div>
              <span>03</span>
              <h3>Think Ahead</h3>
              <p>
                Bring fresh ideas, practical skills and a
                forward-looking approach to business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Application Steps */}
      <section className="career-intro section-padding">
        <div className="container career-intro-grid">
          <div>
            <span className="section-label">HOW TO CONNECT</span>
            <h2>Take Your First Step Towards an Opportunity.</h2>
          </div>

          <div>
            <p>
              Interested in a role? Reach out through our Contact page
              and mention the position or opportunity you want to
              enquire about.
            </p>
            <p>
              You can share your background, relevant skills and
              professional interests. Our team can provide further
              information about availability and the next steps.
            </p>
            <Link to="/contact" className="career-hero-btn">
              Send Your Enquiry <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="career-cta section-padding">
        <div className="container">
          <span className="career-label">TAKE THE NEXT STEP</span>
          <h2>Your Next Opportunity Could Start Here.</h2>
          <p>
            Interested in a professional role or exploring a
            business partnership? Connect with us to start a conversation.
          </p>
          <Link to="/contact" className="career-hero-btn">
            Contact Our Team <span>↗</span>
          </Link>
        </div>
      </section>

    </div>
  );
}