// Donation.jsx - Final version with enhanced animations
import React, { useState, useEffect } from 'react';
import { 
  FaHandHoldingHeart, 
  FaLandmark, 
  FaHospital, 
  FaHome, 
  FaChild, 
  FaUtensils, 
  FaAmbulance, 
  FaMoneyBillAlt,
  FaBoxOpen,
  FaHandsHelping,
  FaUsers,
  FaGlobe,
  FaGraduationCap,
  FaShieldAlt,
  FaSearch
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Donation.css';

const Donation = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [randomQuote, setRandomQuote] = useState('');
  const [animatedElements, setAnimatedElements] = useState(new Set());
  const organizationsPerPage = 7;

  // Complete organization data
  const donationOrganizations = [
    // Government Organizations
    {
      id: 1,
      title: "PM National Relief Fund",
      description: "Central Financial Support for National Relief",
      type: "Government",
      link: "https://pmnrf.gov.in/",
      category: "Financial Aid"
    },
    {
      id: 2,
      title: "PM CARES Fund",
      description: "Emergency Situation Response Fund",
      type: "Government",
      link: "https://pmcares.gov.in/",
      category: "Emergency Relief"
    },
    {
      id: 3,
      title: "NDRF Contributions",
      description: "Supplements State Disaster Response",
      type: "Government",
      link: "https://bharatkosh.gov.in/",
      category: "Disaster Response"
    },
    {
      id: 4,
      title: "National Disaster Management Authority",
      description: "National Policy & Disaster Management",
      type: "Government",
      link: "https://ndma.gov.in/",
      category: "Disaster Management"
    },
    {
      id: 5,
      title: "National Disaster Response Force",
      description: "Search, Rescue, and Emergency Response",
      type: "Government",
      link: "https://ndrf.gov.in/",
      category: "Emergency Response"
    },
    {
      id: 6,
      title: "National Institute of Disaster Management",
      description: "Disaster Training and Capacity Building",
      type: "Government",
      link: "https://nidm.gov.in/",
      category: "Training"
    },
    // State Government Funds
    {
      id: 31,
      title: "Kerala Chief Minister's Relief Fund",
      description: "State-level Financial Assistance",
      type: "Government",
      link: "https://donation.kerala.gov.in/",
      category: "State Relief"
    },
    {
      id: 32,
      title: "Maharashtra Chief Minister's Relief Fund",
      description: "State-level Financial Assistance",
      type: "Government",
      link: "https://cmrf.maharashtra.gov.in/",
      category: "State Relief"
    },
    {
      id: 33,
      title: "Tamil Nadu Chief Minister's Relief Fund",
      description: "State-level Financial Assistance",
      type: "Government",
      link: "https://cmrf.tn.gov.in/",
      category: "State Relief"
    },
    {
      id: 34,
      title: "Gujarat Chief Minister's Relief Fund",
      description: "State-level Financial Assistance",
      type: "Government",
      link: "https://cmrf.gujarat.gov.in/",
      category: "State Relief"
    },
    // Non-Government Organizations
    {
      id: 7,
      title: "Indian Red Cross Society",
      description: "General Medical Assistance and Relief",
      type: "Non-Government",
      link: "https://www.indianredcross.org/",
      category: "Medical Help"
    },
    {
      id: 8,
      title: "Goonj",
      description: "Material Support and Livelihoods",
      type: "Non-Government",
      link: "https://goonj.org/",
      category: "Essential Supplies"
    },
    {
      id: 9,
      title: "Rapid Response",
      description: "Immediate Response to Emergencies",
      type: "Non-Government",
      link: "https://www.rapidresponse.org/",
      category: "Emergency Response"
    },
    {
      id: 10,
      title: "The Akshaya Patra Foundation",
      description: "Large-Scale Emergency Food Relief",
      type: "Non-Government",
      link: "https://www.akshayapatra.org/",
      category: "Food Donation"
    },
    {
      id: 11,
      title: "HelpAge India",
      description: "Elderly Care and Healthcare Support",
      type: "Non-Government",
      link: "https://www.helpageindia.org/",
      category: "Medical Help"
    },
    {
      id: 12,
      title: "Bal Raksha Bharat",
      description: "Child Protection and Welfare",
      type: "Non-Government",
      link: "https://balrakshabharat.org/",
      category: "Child Support"
    },
    {
      id: 13,
      title: "Habitat for Humanity",
      description: "Long-Term Shelter and Housing",
      type: "Non-Government",
      link: "https://www.habitat.org/",
      category: "Shelter Support"
    },
    {
      id: 14,
      title: "SEEDS India",
      description: "Sustainable Development and Disaster Resilience",
      type: "Non-Government",
      link: "https://www.seedsindia.org/",
      category: "Disaster Management"
    },
    {
      id: 15,
      title: "Doctors For You",
      description: "Emergency Medical Services",
      type: "Non-Government",
      link: "https://doctorsforyou.org/",
      category: "Medical Help"
    },
    {
      id: 16,
      title: "Khalsa Aid India",
      description: "Humanitarian Aid and Relief",
      type: "Non-Government",
      link: "https://www.khalsaaid.org/",
      category: "Humanitarian Aid"
    },
    {
      id: 17,
      title: "Smile Foundation",
      description: "Child & Family Welfare",
      type: "Non-Government",
      link: "https://www.smilefoundationindia.org/",
      category: "Child Support"
    },
    {
      id: 18,
      title: "Americares India",
      description: "Medical Supplies and Healthcare",
      type: "Non-Government",
      link: "https://www.americares.org/",
      category: "Medical Help"
    },
    {
      id: 19,
      title: "Care India",
      description: "Disaster Relief and Development",
      type: "Non-Government",
      link: "https://www.careindia.org/",
      category: "Disaster Relief"
    },
    {
      id: 20,
      title: "Oxfam India",
      description: "Humanitarian Response and Development",
      type: "Non-Government",
      link: "https://www.oxfamindia.org/",
      category: "Humanitarian Aid"
    },
    {
      id: 21,
      title: "Ramakrishna Mission",
      description: "Relief, Rehabilitation and Service",
      type: "Non-Government",
      link: "https://www.belurmath.org/",
      category: "Relief Services"
    },
    {
      id: 22,
      title: "UNICEF India",
      description: "Child-Focused Humanitarian Support",
      type: "Non-Government",
      link: "https://www.unicef.org/india/",
      category: "Child Support"
    },
    {
      id: 23,
      title: "World Vision India",
      description: "Disaster Relief and Community Development",
      type: "Non-Government",
      link: "https://www.worldvision.in/",
      category: "Disaster Relief"
    },
    {
      id: 24,
      title: "Lions Clubs International",
      description: "Local Community Service and Support",
      type: "Non-Government",
      link: "https://www.lionsclubs.org/",
      category: "Community Service"
    },
    {
      id: 25,
      title: "ActionAid Association",
      description: "Community-Led Development and Relief",
      type: "Non-Government",
      link: "https://www.actionaidindia.org/",
      category: "Community Development"
    },
    {
      id: 26,
      title: "Child Rights and You",
      description: "Child Rights Protection and Advocacy",
      type: "Non-Government",
      link: "https://www.cry.org/",
      category: "Child Rights"
    },
    {
      id: 27,
      title: "GiveIndia",
      description: "Vetted NGO Donation Platform",
      type: "Non-Government",
      link: "https://www.giveindia.org/",
      category: "Donation Platform"
    },
    {
      id: 28,
      title: "GlobalGiving",
      description: "Vetted Global Causes Platform",
      type: "Non-Government",
      link: "https://www.globalgiving.org/",
      category: "Donation Platform"
    },
    {
      id: 29,
      title: "Direct Relief",
      description: "Medical Aid and Support",
      type: "Non-Government",
      link: "https://www.directrelief.org/",
      category: "Medical Help"
    },
    {
      id: 30,
      title: "SOS Children's Villages",
      description: "Child Care in Disaster Situations",
      type: "Non-Government",
      link: "https://www.soschildrensvillages.in/",
      category: "Child Support"
    }
  ];

  // 50 Pre-defined Quotes
  const quotes = [
    "The best way to find yourself is to lose yourself in the service of others. - Mahatma Gandhi",
    "No one has ever become poor by giving. - Anne Frank",
    "We make a living by what we get, but we make a life by what we give. - Winston Churchill",
    "The meaning of life is to find your gift. The purpose of life is to give it away. - Pablo Picasso",
    "We rise by lifting others. - Robert Ingersoll",
    "Help others without any reason and give without the expectation of receiving anything in return. - Roy T. Bennett",
    "A kind gesture can reach a wound that only compassion can heal. - Steve Maraboli",
    "You have not lived today until you have done something for someone who can never repay you. - John Bunyan",
    "The simplest acts of kindness are by far more powerful than a thousand heads bowing in prayer. - Mahatma Gandhi",
    "Service to others is the rent you pay for your room here on earth. - Muhammad Ali",
    "When we give cheerfully and accept gratefully, everyone is blessed. - Maya Angelou",
    "The value of a man resides in what he gives and not in what he is capable of receiving. - Albert Einstein",
    "We can't help everyone, but everyone can help someone. - Ronald Reagan",
    "Giving is not just about making a donation. It is about making a difference. - Kathy Calvin",
    "To the world you may be one person, but to one person you may be the world. - Dr. Seuss",
    "The fragrance always remains in the hand that gives the rose. - Hada Bejar",
    "It's not how much we give but how much love we put into giving. - Mother Teresa",
    "The best thing to do with the best things in life is to give them away. - Dorothy Day",
    "We make a living by what we get. We make a life by what we give. - Winston Churchill",
    "The purpose of human life is to serve, and to show compassion and the will to help others. - Albert Schweitzer",
    "Only a life lived for others is a life worthwhile. - Albert Einstein",
    "The measure of life is not its duration, but its donation. - Peter Marshall",
    "The heart that gives, gathers. - Tao Te Ching",
    "You give but little when you give of your possessions. It is when you give of yourself that you truly give. - Kahlil Gibran",
    "Give what you have. To someone, it may be better than you dare to think. - Henry Wadsworth Longfellow",
    "Happiness doesn't result from what we get, but from what we give. - Ben Carson",
    "The greatest good you can do for another is not just share your riches, but reveal to them their own. - Benjamin Disraeli",
    "No one is useless in this world who lightens the burdens of another. - Charles Dickens",
    "The smallest act of kindness is worth more than the grandest intention. - Oscar Wilde",
    "We can do no great things, only small things with great love. - Mother Teresa",
    "Carry out a random act of kindness, with no expectation of reward, safe in the knowledge that one day someone might do the same for you. - Princess Diana",
    "The miracle is this: the more we share, the more we have. - Leonard Nimoy",
    "Always give without remembering and always receive without forgetting. - Brian Tracy",
    "Generosity is giving more than you can, and pride is taking less than you need. - Kahlil Gibran",
    "What we do for ourselves dies with us. What we do for others and the world remains and is immortal. - Albert Pike",
    "The most truly generous persons are those who give silently without hope of praise or reward. - Carol Ryrie Brink",
    "There is no exercise better for the heart than reaching down and lifting people up. - John Holmes",
    "Giving is the master key to success, in all applications of human life. - Bryant McGill",
    "The greatest gift you can give someone is your time because when you give your time, you are giving a portion of your life that you will never get back. - Anonymous",
    "Kindness in words creates confidence. Kindness in thinking creates profoundness. Kindness in giving creates love. - Lao Tzu",
    "The meaning of life is to plant trees, under whose shade you do not expect to sit. - Nelson Henderson",
    "The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate, to have it make some difference that you have lived and lived well. - Ralph Waldo Emerson",
    "You have two hands. One to help yourself, the second to help others. - Audrey Hepburn",
    "The best way to not feel hopeless is to get up and do something. Don't wait for good things to happen to you. If you go out and make some good things happen, you will fill the world with hope, you will fill yourself with hope. - Barack Obama",
    "The world is changed by your example, not by your opinion. - Paulo Coelho",
    "One of the most important things you can do on this earth is to let people know they are not alone. - Shannon L. Alder",
    "The purpose of human life is to serve and to show compassion and the will to help others. - Albert Schweitzer",
    "When you are kind to others, it not only changes you, it changes the world. - Harold Kushner",
    "The test of our progress is not whether we add more to the abundance of those who have much; it is whether we provide enough for those who have too little. - Franklin D. Roosevelt",
    "Life's most persistent and urgent question is, 'What are you doing for others?' - Martin Luther King Jr."
  ];

  const stats = [
    { number: "50+", label: "Trusted Organizations" },
    { number: "2 Types", label: "Government & NGO" },
    { number: "15+", label: "Categories" },
    { number: "Pan-India", label: "Coverage" }
  ];

  const categories = [
    'all', 'Government', 'Non-Government', 'Medical Help', 'Disaster Relief', 
    'Child Support', 'Food Donation', 'Emergency Response', 'Financial Aid'
  ];

  // Filter organizations
  const filteredOrganizations = donationOrganizations.filter(org => {
    const matchesFilter = activeFilter === 'all' || org.type === activeFilter || org.category === activeFilter;
    const matchesSearch = org.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Pagination logic
  const indexOfLastOrg = currentPage * organizationsPerPage;
  const indexOfFirstOrg = indexOfLastOrg - organizationsPerPage;
  const currentOrganizations = filteredOrganizations.slice(indexOfFirstOrg, indexOfLastOrg);
  const totalPages = Math.ceil(filteredOrganizations.length / organizationsPerPage);

  // Function to scroll to the top of the organization grid
  const scrollToOrganizations = () => {
    document.querySelector('.organizations-section').scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  };

  // Pagination handler
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    scrollToOrganizations();
  };

  // Random quote selection
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setRandomQuote(quotes[randomIndex]);
  }, []);

  // Scroll animation effect
  useEffect(() => {
    const handleScroll = () => {
      const elements = [
        { selector: '.donation-hero', offset: 0.9 },
        { selector: '.section-header', offset: 0.8 },
        { selector: '.container', offset: 0.8 },
        { selector: '.quote-section', offset: 0.8 },
        { selector: '.filters-container', offset: 0.8 },
        { selector: '.info-section', offset: 0.8 },
        { selector: '.section-title', offset: 0.8 },
        { selector: '.section-subtitle', offset: 0.8 },
        { selector: '.search-box', offset: 0.8 },
        { selector: '.category-filters', offset: 0.8 },
        { selector: '.org-card', offset: 0.7 },
        { selector: '.info-content h2', offset: 0.8 },
        { selector: '.info-step', offset: 0.7 },
        { selector: '.quote-content', offset: 0.8 },
        { selector: '.pagination-container', offset: 0.7 },
        { selector: '.no-results', offset: 0.8 },
        { selector: '.hero-title', offset: 0.9 },
        { selector: '.hero-subtitle', offset: 0.85 },
        { selector: '.hero-stats', offset: 0.8 },
        { selector: '.cta-button', offset: 0.75 },
        { selector: '.info-steps', offset: 0.7 }
      ];

      elements.forEach(({ selector, offset }) => {
        const elementList = document.querySelectorAll(selector);
        elementList.forEach(element => {
          const elementTop = element.getBoundingClientRect().top;
          if (elementTop < window.innerHeight * offset && !animatedElements.has(element)) {
            element.classList.add('visible');
            setAnimatedElements(prev => new Set(prev).add(element));
          }
        });
      });
      
      // Re-run handleScroll immediately after a page change to check visibility of new elements
      if (currentOrganizations.length > 0) {
        document.querySelectorAll('.org-card:not(.visible)').forEach(card => {
          const cardTop = card.getBoundingClientRect().top;
          if (cardTop < window.innerHeight * 0.7 && !animatedElements.has(card)) {
             card.classList.add('visible');
             setAnimatedElements(prev => new Set(prev).add(card));
          }
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial check on mount
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animatedElements, currentOrganizations]);

  // Reset to page 1 when filters or search changes
  useEffect(() => {
    setCurrentPage(1);
    setAnimatedElements(new Set());
  }, [activeFilter, searchTerm]);
  
  // Reset animations when page changes
  useEffect(() => {
    setAnimatedElements(new Set());
  }, [currentPage]);

  const handleDonateClick = (link, title) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const getCategoryColor = (type) => {
    return type === 'Government' ? '#667eea' : '#764ba2';
  };

  // Professional icons mapping
  const getCategoryIcon = (category) => {
    const icons = {
      'Medical Help': <FaHospital />,
      'Disaster Relief': <FaHandHoldingHeart />,
      'Child Support': <FaChild />,
      'Food Donation': <FaUtensils />,
      'Emergency Response': <FaAmbulance />,
      'Financial Aid': <FaMoneyBillAlt />,
      'Essential Supplies': <FaBoxOpen />,
      'Shelter Support': <FaHome />,
      'Humanitarian Aid': <FaHandsHelping />,
      'Relief Services': <FaHandHoldingHeart />,
      'Community Service': <FaUsers />,
      'Donation Platform': <FaGlobe />,
      'State Relief': <FaLandmark />,
      'Training': <FaGraduationCap />,
      'Disaster Management': <FaShieldAlt />
    };
    return icons[category] || <FaHandHoldingHeart />;
  };

  // Pagination component
  const Pagination = () => {
    if (totalPages <= 1) return null;

    const pageNumbers = [];
    for (let i = 1; i <= totalPages; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="pagination-container">
        <div className="pagination">
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            Previous
          </button>
          
          {pageNumbers.map(number => (
            <button
              key={number}
              className={`pagination-btn ${currentPage === number ? 'active' : ''}`}
              onClick={() => handlePageChange(number)}
            >
              {number}
            </button>
          ))}
          
          <button
            className="pagination-btn"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>
        <div className="pagination-info">
          Page {currentPage} of {totalPages} • Showing {indexOfFirstOrg + 1}-{Math.min(indexOfLastOrg, filteredOrganizations.length)} of {filteredOrganizations.length} organizations
        </div>
      </div>
    );
  };

  return (
    <div className="donation-page">
      <Navbar />
      
      <main className="donation-main">
        {/* Hero Section */}
        <section className="donation-hero">
          {/* Add floating particles */}
          <div className="hero-particle"></div>
          <div className="hero-particle"></div>
          <div className="hero-particle"></div>
          
          <div className="hero-content">
            <h1 className="hero-title">
              Your <span className="gradient-text">Donation</span> Can<br />
              Change <span className="highlight-text">Lives</span>
            </h1>
            <p className="hero-subtitle">
              Directly support trusted organizations making real impact. 
              We connect you with 50+ verified Government and NGO platforms 
              where your contribution reaches those who need it most.
            </p>
            <div className="hero-stats">
              {stats.map((stat, index) => (
                <div key={index} className="hero-stat">
                  <div className="hero-stat-number">{stat.number}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
            <button 
              className="cta-button"
              onClick={() => document.querySelector('.organizations-section').scrollIntoView({ behavior: 'smooth' })}
            >
              Explore Trusted Organizations
            </button>
          </div>
        </section>

        {/* Organizations Section */}
        <section className="organizations-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Trusted Donation Platforms</h2>
              <p className="section-subtitle">
                Browse through 50+ verified organizations. Click "Visit Site" to be directed to their official donation platform.
              </p>
            </div>

            {/* Filters and Search */}
            <div className="filters-container">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search organizations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                <span className="search-icon"><FaSearch /></span>
              </div>
              
              <div className="category-filters">
                {categories.map(category => (
                  <button
                    key={category}
                    className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                    onClick={() => setActiveFilter(category)}
                  >
                    {category === 'all' ? 'All' : category}
                  </button>
                ))}
              </div>
            </div>

            {/* Organizations Grid */}
            <div className="organizations-grid">
              {currentOrganizations.map((org) => (
                <div key={org.id} className="org-card">
                  {/* Background pattern for enhanced animations */}
                  <div className="card-bg-pattern"></div>
                  
                  <div className="card-header">
                    <div className="org-icon">
                      {getCategoryIcon(org.category)}
                      {/* Particles for enhanced hover effects */}
                      <div className="particle"></div>
                      <div className="particle"></div>
                      <div className="particle"></div>
                    </div>
                    <div 
                      className="org-type-badge"
                      style={{ background: getCategoryColor(org.type) }}
                    >
                      {org.type}
                    </div>
                  </div>
                  
                  {/* Card content wrapper for staggered animations */}
                  <div className="card-content">
                    <h3 className="org-title">{org.title}</h3>
                    <p className="org-category">{org.category}</p>
                    <p className="org-description">{org.description}</p>
                  </div>
                  
                  <div className="card-footer">
                    <button 
                      className="visit-site-btn"
                      onClick={() => handleDonateClick(org.link, org.title)}
                      style={{ background: getCategoryColor(org.type) }}
                    >
                      Visit Official Site
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <Pagination />

            {filteredOrganizations.length === 0 && (
              <div className="no-results">
                <h3>No organizations found</h3>
                <p>Try adjusting your search or filter criteria</p>
              </div>
            )}
          </div>
        </section>

        {/* Info Section */}
        <section className="info-section">
          <div className="container">
            <div className="info-content">
              <h2>How It Works</h2>
              <div className="info-steps">
                <div className="info-step">
                  <div className="step-number">1</div>
                  <h3>Browse Trusted Organizations</h3>
                  <p>Explore 50+ verified Government and NGO platforms</p>
                </div>
                <div className="info-step">
                  <div className="step-number">2</div>
                  <h3>Select Your Cause</h3>
                  <p>Choose from medical aid, disaster relief, child welfare, and more</p>
                </div>
                <div className="info-step">
                  <div className="step-number">3</div>
                  <h3>Visit Official Site</h3>
                  <p>Get redirected to the organization's secure donation platform</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quote Section */}
        <section className="quote-section">
          <div className="container">
            <div className="quote-content">
              <blockquote className="inspiring-quote">
                "{randomQuote}"
              </blockquote>
              <p className="quote-subtext">
                Your support can bring hope and relief to those in need. Every contribution matters.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Donation;