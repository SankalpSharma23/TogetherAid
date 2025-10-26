// components/Volunteer.jsx - UPDATED WITH DONATION-STYLE CARDS
import React, { useState, useEffect } from 'react';
import './Style/Volunteer.css'
import {
  FaFirstAid,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaUsers,
  FaShieldAlt,
  FaHandHoldingHeart,
  FaHeart,
  FaClock,
  FaCheckCircle,
  FaCompass,
  FaHeadset,
  FaMobileAlt,
  FaGlobeAmericas,
  FaExclamationTriangle,
  FaLanguage,
  FaUserCheck,
  FaNetworkWired,
  FaLink,
  FaBuilding,
  FaAmbulance,
  FaGlobe,
  FaHandsHelping,
  FaCross,
  FaUniversity,
  FaLandmark,
  FaHandHoldingUsd,
  FaHome,
  FaShieldVirus,
  FaWater,
  FaSatellite,
  FaCloudSunRain,
  FaChild,
  FaHouseUser,
  FaSchool,
  FaFemale,
  FaSearch
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Home.css';

function Volunteer() {
  const [animatedElements, setAnimatedElements] = useState(new Set());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isFiltering, setIsFiltering] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const organizationsPerPage = 9;
  
  // Categories for filtering
  const categories = [
    { id: 'all', name: 'All Organizations', icon: <FaGlobe /> },
    { id: 'national', name: 'National Government', icon: <FaBuilding /> },
    { id: 'state', name: 'State Authorities', icon: <FaLandmark /> },
    { id: 'ngo', name: 'NGOs & Non-Profits', icon: <FaHandsHelping /> },
    { id: 'international', name: 'International NGOs', icon: <FaUniversity /> }
  ];

  // Complete organization data from your PDF
  const volunteerOrganizations = [
    // National Government Bodies
    {
      id: 1,
      category: 'national',
      type: 'Government',
      icon: <FaBuilding />,
      title: "National Disaster Management Authority (NDMA)",
      description: "Statutory Apex Body for policy, plans, and guidelines for Disaster Management in India.",
      commitment: "Refer to official site for engagement models",
      urgent: false,
      website: "https://ndma.gov.in"
    },
    {
      id: 2,
      category: 'national',
      type: 'Government',
      icon: <FaShieldVirus />,
      title: "Disaster Management Division, MHA",
      description: "Central Government division for all disaster management matters.",
      commitment: "Government service roles",
      urgent: false,
      website: "https://ndmindia.nic.in"
    },
    {
      id: 3,
      category: 'national',
      type: 'Government',
      icon: <FaAmbulance />,
      title: "National Disaster Response Force (NDRF)",
      description: "Specialized Central force for immediate response and rescue operations during disasters.",
      commitment: "Professional/Volunteer recruitment",
      urgent: true,
      website: "https://ndrf.gov.in"
    },
    {
      id: 4,
      category: 'national',
      type: 'Government',
      icon: <FaSchool />,
      title: "National Institute of Disaster Management",
      description: "Government Training & Research Institute offering capacity building programs.",
      commitment: "Training/Research roles",
      urgent: false,
      website: "https://nidm.gov.in"
    },
    {
      id: 5,
      category: 'national',
      type: 'Government',
      icon: <FaPhoneAlt />,
      title: "Emergency Response Support System (112)",
      description: "Pan-India single emergency number system for all emergencies.",
      commitment: "Project-based or coordination roles",
      urgent: true,
      website: "https://112.gov.in"
    },
    {
      id: 6,
      category: 'national',
      type: 'Government',
      icon: <FaCloudSunRain />,
      title: "India Meteorological Department",
      description: "Scientific/Early Warning agency for weather and cyclone alerts.",
      commitment: "Scientific/Technical roles",
      urgent: false,
      website: "https://mausam.imd.gov.in"
    },
    {
      id: 7,
      category: 'national',
      type: 'Government',
      icon: <FaWater />,
      title: "Indian National Centre for Ocean Information",
      description: "Scientific agency for ocean and Tsunami related warnings.",
      commitment: "Scientific/Technical roles",
      urgent: false,
      website: "https://incois.gov.in"
    },
    {
      id: 8,
      category: 'national',
      type: 'Government',
      icon: <FaWater />,
      title: "Central Water Commission",
      description: "Flood Forecasting and monitoring agency.",
      commitment: "Technical/Field roles",
      urgent: false,
      website: "https://cwc.gov.in"
    },
    {
      id: 9,
      category: 'national',
      type: 'Government',
      icon: <FaSatellite />,
      title: "Disaster Management Support",
      description: "Space Data/Geo-spatial utilization for disaster management.",
      commitment: "Technical/GIS specialist roles",
      urgent: false,
      website: "https://nrsc.gov.in"
    },

    // Major NGOs & Government-Affiliated Bodies
    {
      id: 10,
      category: 'ngo',
      type: 'NGO',
      icon: <FaCross />,
      title: "Indian Red Cross Society",
      description: "Major voluntary body for First Aid, relief, and SERV volunteer program.",
      commitment: "Varies; from 'on-call' to 'regular shifts'",
      urgent: true,
      website: "https://www.indianredcross.org"
    },
    {
      id: 11,
      category: 'ngo',
      type: 'NGO',
      icon: <FaHandHoldingUsd />,
      title: "Goonj",
      description: "Indian Non-Profit focused on material relief and long-term rehabilitation.",
      commitment: "Flexible/Project-based",
      urgent: false,
      website: "https://goonj.org"
    },
    {
      id: 12,
      category: 'ngo',
      type: 'NGO',
      icon: <FaFirstAid />,
      title: "Rapid Response",
      description: "Specialist NGO for quick, efficient disaster relief and recovery.",
      commitment: "Emergency response roles",
      urgent: true,
      website: "https://www.rapidresponse.org.in"
    },
    {
      id: 13,
      category: 'international',
      type: 'International',
      icon: <FaChild />,
      title: "Bal Raksha Bharat",
      description: "International NGO focusing on child protection during crises.",
      commitment: "Professional/Field roles",
      urgent: false,
      website: "https://www.balrakshabharat.org"
    },
    {
      id: 14,
      category: 'ngo',
      type: 'NGO',
      icon: <FaHome />,
      title: "SEEDS",
      description: "Focuses on disaster risk reduction and resilient infrastructure.",
      commitment: "Technical/Community roles",
      urgent: false,
      website: "https://www.seedsindia.org"
    },
    {
      id: 15,
      category: 'international',
      type: 'International',
      icon: <FaHandHoldingHeart />,
      title: "World Vision India",
      description: "Christian Humanitarian organization in child-focused relief.",
      commitment: "Professional/Community roles",
      urgent: false,
      website: "https://www.worldvision.in"
    },
    {
      id: 16,
      category: 'international',
      type: 'International',
      icon: <FaHouseUser />,
      title: "Habitat for Humanity",
      description: "Focuses on long-term reconstruction and housing rehabilitation.",
      commitment: "Construction/Coordination roles",
      urgent: false,
      website: "https://www.habitatindia.org"
    },
    {
      id: 17,
      category: 'international',
      type: 'International',
      icon: <FaFemale />,
      title: "CARE India",
      description: "Works on humanitarian aid and gender equality in relief.",
      commitment: "Professional/Field roles",
      urgent: false,
      website: "https://www.careindia.org"
    },
    {
      id: 18,
      category: 'international',
      type: 'International',
      icon: <FaFirstAid />,
      title: "Doctors Without Borders (MSF)",
      description: "International Medical NGO for medical professionals in crises.",
      commitment: "Professional-level commitment",
      urgent: false,
      website: "https://www.msf.org"
    },
    {
      id: 19,
      category: 'international',
      type: 'International',
      icon: <FaGlobe />,
      title: "ActionAid Association",
      description: "Focuses on long-term vulnerability reduction and community resilience.",
      commitment: "Professional/Community roles",
      urgent: false,
      website: "https://www.actionaidindia.org"
    },

    // Sample State Authorities (you can add more from your PDF)
    {
      id: 20,
      category: 'state',
      type: 'State Authority',
      icon: <FaLandmark />,
      title: "Andhra Pradesh SDMA",
      description: "State Disaster Management Authority for Andhra Pradesh.",
      commitment: "State government roles",
      urgent: false,
      website: "https://apsdma.ap.gov.in"
    },
    {
      id: 21,
      category: 'state',
      type: 'State Authority',
      icon: <FaLandmark />,
      title: "Kerala SDMA",
      description: "Kerala State Disaster Management Authority.",
      commitment: "State government roles",
      urgent: false,
      website: "https://sdma.kerala.gov.in"
    },
    {
      id: 22,
      category: 'state',
      type: 'State Authority',
      icon: <FaLandmark />,
      title: "Maharashtra SDMA",
      description: "Maharashtra State Disaster Management Authority.",
      commitment: "State government roles",
      urgent: false,
      website: "https://sdma.maharashtra.gov.in"
    },
    {
      id: 23,
      category: 'state',
      type: 'State Authority',
      icon: <FaLandmark />,
      title: "Tamil Nadu SDMA",
      description: "Tamil Nadu State Disaster Management Authority.",
      commitment: "State government roles",
      urgent: false,
      website: "https://tnsdma.tn.gov.in"
    },
    {
      id: 24,
      category: 'state',
      type: 'State Authority',
      icon: <FaLandmark />,
      title: "Gujarat SDMA",
      description: "Gujarat State Disaster Management Authority.",
      commitment: "State government roles",
      urgent: false,
      website: "https://gsdma.gujarat.gov.in"
    }
  ];

  // Filter organizations based on selected category and search term
  const filteredOrganizations = volunteerOrganizations.filter(org => {
    const matchesCategory = selectedCategory === 'all' || org.category === selectedCategory;
    const matchesSearch = org.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         org.type.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination
  const indexOfLastOrg = currentPage * organizationsPerPage;
  const indexOfFirstOrg = indexOfLastOrg - organizationsPerPage;
  const currentOrganizations = filteredOrganizations.slice(indexOfFirstOrg, indexOfLastOrg);
  const totalPages = Math.ceil(filteredOrganizations.length / organizationsPerPage);

  // Handle category change with smooth transition
  const handleCategoryChange = (categoryId) => {
    setIsFiltering(true);
    setSelectedCategory(categoryId);
    setCurrentPage(1);
    
    setTimeout(() => {
      setIsFiltering(false);
    }, 500);
  };

  // Handle search
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    scrollToOrganizations();
  };

  // Scroll to organizations
  const scrollToOrganizations = () => {
    document.querySelector('.volunteer-roles-section')?.scrollIntoView({ 
      behavior: 'smooth', 
      block: 'start' 
    });
  };

  // Animation for organization cards
  useEffect(() => {
    const handleCardAnimations = () => {
      const cards = document.querySelectorAll('.volunteer-role-card');
      const windowHeight = window.innerHeight;
      
      cards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        const triggerPoint = windowHeight - 100;
        
        if (cardTop < triggerPoint && !card.classList.contains('visible')) {
          setTimeout(() => {
            card.classList.add('visible');
          }, (index % 10) * 100);
        }
      });
    };

    window.addEventListener('scroll', handleCardAnimations);
    handleCardAnimations();

    return () => {
      window.removeEventListener('scroll', handleCardAnimations);
    };
  }, [currentOrganizations]);

  // Existing scroll animations for other elements
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      const animatedSections = [
        ...document.querySelectorAll('.impact-card, .requirement-card, .process-step, .training-module,.section-subtitle')
      ];
      
      const sectionTitles = [
  ...document.querySelectorAll('.volunteer-hero-title, .volunteer-roles-title, .volunteer-impact-title, .volunteer-requirements-title, .volunteer-process-title, .features-title')
];

      const ctaSections = document.querySelectorAll('.mid-page-cta');

      sectionTitles.forEach(title => {
        const sectionTop = title.getBoundingClientRect().top + scrollPosition;
        const triggerPoint = sectionTop - windowHeight + 100;
        
        if (scrollPosition > triggerPoint && !animatedElements.has(title)) {
          title.classList.add('visible');
          setAnimatedElements(prev => new Set(prev).add(title));
        }
      });

      animatedSections.forEach((element, index) => {
        const sectionTop = element.getBoundingClientRect().top + scrollPosition;
        const triggerPoint = sectionTop - windowHeight + 100;
        
        if (scrollPosition > triggerPoint && !animatedElements.has(element)) {
          setTimeout(() => {
            element.classList.add('visible');
            setAnimatedElements(prev => new Set(prev).add(element));
          }, (index % 6) * 100);
        }
      });

      ctaSections.forEach(ctaSection => {
        const sectionTop = ctaSection.getBoundingClientRect().top + scrollPosition;
        const triggerPoint = sectionTop - windowHeight + 150;
        
        if (scrollPosition > triggerPoint) {
          const ctaInner = ctaSection.querySelector('.cta-inner');
          if (ctaInner) {
            Array.from(ctaInner.children).forEach((child, index) => {
              setTimeout(() => {
                child.classList.add('visible');
              }, index * 200);
            });
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [animatedElements]);

  // Reset to page 1 when filters or search changes
  useEffect(() => {
    setCurrentPage(1);
    setAnimatedElements(new Set());
  }, [selectedCategory, searchTerm]);

  // Reset animations when page changes
  useEffect(() => {
    setAnimatedElements(new Set());
  }, [currentPage]);

  const impactAreas = [
    {
      icon: <FaCompass />,
      title: "Emergency Navigation",
      description: "Guide people through crisis situations by providing clear directions, safety information, and service connections."
    },
    {
      icon: <FaHeadset />,
      title: "24/7 Crisis Support",
      description: "Ensure someone is always available to help, regardless of time or day, during emergency situations."
    },
    {
      icon: <FaMobileAlt />,
      title: "Digital Lifeline",
      description: "Use technology to create immediate connections between people in need and available emergency services."
    },
    {
      icon: <FaGlobeAmericas />,
      title: "Community Resilience",
      description: "Strengthen community networks and build resilient support systems that activate during emergencies."
    }
  ];

  const requirements = [
    {
      icon: <FaHeart />,
      title: "Compassionate Heart",
      description: "Genuine desire to help others and provide emotional support during difficult times."
    },
    {
      icon: <FaShieldAlt />,
      title: "Reliability",
      description: "Commit to scheduled shifts and respond promptly when on-call for emergency situations."
    },
    {
      icon: <FaUsers />,
      title: "Communication Skills",
      description: "Clear communication abilities and active listening skills to understand and address needs effectively."
    },
    {
      icon: <FaExclamationTriangle />,
      title: "Crisis Management",
      description: "Ability to remain calm and think clearly under pressure during emergency situations."
    }
  ];

  const trainingModules = [
    {
      title: "Crisis Intervention Training",
      duration: "4 hours",
      topics: ["Active listening skills", "De-escalation techniques", "Trauma-informed care", "Emergency protocols"]
    },
    {
      title: "Emergency Resource Navigation",
      duration: "3 hours",
      topics: ["Local service databases", "Shelter coordination", "Medical service access", "Transportation logistics"]
    },
    {
      title: "Digital Platform Proficiency",
      duration: "2 hours",
      topics: ["Platform navigation", "Real-time updates", "Safety verification", "User support protocols"]
    },
    {
      title: "Cultural Competency",
      duration: "2 hours",
      topics: ["Cultural sensitivity", "Language considerations", "Accessibility needs", "Community-specific protocols"]
    }
  ];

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

  const handleDonateClick = (link, title) => {
    window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Navbar />
      
      {/* Volunteer Hero Section */}
      <section className="volunteer-hero">
        <div className="home-content">
          <h1 className="volunteer-hero-title">Join Official Disaster Management Organizations</h1>
          <p>Connect directly with government bodies and NGOs working in disaster management and emergency response across India.</p>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">Partner Organizations</span>
            </div>
            <div className="stat">
              <span className="stat-number">National</span>
              <span className="stat-label">Coverage</span>
            </div>
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Emergency Response</span>
            </div>
          </div>
          <button className="home-cta-button" onClick={scrollToOrganizations}>
            Explore Opportunities
          </button>
        </div>
      </section>

      {/* Updated Volunteer Organizations Section with Filter */}
      <section className="volunteer-roles-section">
        <div className="features-section">
          <h2 className="features-title volunteer-roles-title">Official Volunteer Organizations</h2>
          <p className="section-subtitle">Choose from national government bodies, state authorities, and NGOs working in disaster management</p>
          
          {/* Search and Category Filter */}
          <div className="filters-section">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search organizations..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
              />
              <span className="search-icon"><FaSearch /></span>
            </div>
            
            <div className="filter-btn-main">
              {categories.map(category => (
                <button
                  key={category.id}
                  className={`filter-btn ${selectedCategory === category.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  <span className="filter-icon">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Loading state during filtering */}
          {isFiltering && (
            <div style={{textAlign: 'center', margin: '2rem 0'}}>
              <p>Loading organizations...</p>
            </div>
          )}

          <div className="volunteer-roles-grid">
            {currentOrganizations.map((org, index) => (
              <div 
                key={org.id} 
                className={`volunteer-role-card ${org.urgent ? 'urgent-role' : ''} ${org.category}`}
                style={{ animationDelay: `${(index % 10) * 0.1}s` }}
              >
                
                <div className="number-badge">{org.id}</div>
                
                <div className="card-header">
                  <div className="org-icon">
                    {org.icon}
                    <div className="particle"></div>
                    <div className="particle"></div>
                    <div className="particle"></div>
                  </div>
                  <div className="org-type-badge">
                    {org.type}
                  </div>
                </div>
                
                <div className="card-content">
                  <h3 className="org-title">{org.title}</h3>
                  <p className="org-category" >{org.category === 'national' ? 'National Government' : 
                                            org.category === 'state' ? 'State Authority' : 
                                            org.category === 'ngo' ? 'NGO & Non-Profit' : 
                                            'International NGO'}</p>
                  <p className="org-description">{org.description}</p>
                  
                  <div className="commitment-info">
                    <FaClock style={{ marginRight: '8px' }} />
                    <span><strong>Engagement:</strong> {org.commitment}</span>
                  </div>
                </div>
                
                <a 
                  href={org.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="volunteer-apply-btn"
                  onClick={() => handleDonateClick(org.website, org.title)}
                >
                  <FaLink />
                  Visit Official Website
                </a>
              </div>
            ))}
          </div>
          
          {/* Pagination */}
          <Pagination />

          {filteredOrganizations.length === 0 && !isFiltering && (
            <div className="no-results">
              <h3>No organizations found</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          )}
          
          <div className="training-note" style={{marginTop: '3rem'}}>
            <p><strong>Note:</strong> This directory includes major national organizations. For complete list of all State Disaster Management Authorities and other organizations, please refer to the full directory.</p>
          </div>
        </div>
      </section>

      {/* Rest of your existing sections */}
      <section className="volunteer-impact-section">
        <div className="features-section">
          <h2 className="features-title volunteer-impact-title">Your Impact Matters</h2>
          <p className="section-subtitle">Every connection you make helps save lives and build stronger, more resilient communities</p>
          <div className="impact-grid">
            {impactAreas.map((impact, index) => (
              <div 
                key={index} 
                className="impact-card feature-card"
              >
                <div className="feature-icon">
                  {impact.icon}
                </div>
                <h3>{impact.title}</h3>
                <p className="feature-description">{impact.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="volunteer-requirements-section">
        <div className="features-section">
          <h2 className="features-title volunteer-requirements-title">What We Look For</h2>
          <p className="section-subtitle">These qualities help our volunteers provide the best support during emergencies</p>
          <div className="requirements-grid">
            {requirements.map((requirement, index) => (
              <div 
                key={index} 
                className="requirement-card feature-card"
              >
                <div className="feature-icon">
                  {requirement.icon}
                </div>
                <h3>{requirement.title}</h3>
                <p className="feature-description">{requirement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="volunteer-training-section">
        <div className="features-section">
          <h2 className="features-title">Comprehensive Training</h2>
          <p className="section-subtitle">We provide all the training you need to be effective and confident in your role</p>
          <div className="training-modules">
            {trainingModules.map((module, index) => (
              <div key={index} className="training-module">
                <h4>{module.title}</h4>
                <span className="duration">Duration: {module.duration}</span>
                <ul>
                  {module.topics.map((topic, idx) => (
                    <li key={idx}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="training-note">
            <p><strong>Note:</strong> All training is provided free of charge and can be completed online at your own pace.</p>
          </div>
        </div>
      </section>

      <section className="volunteer-process-section">
        <div className="features-section">
          <h2 className="features-title volunteer-process-title">Join Our Team in 4 Simple Steps</h2>
          <div className="process-steps">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Complete Application</h3>
                <p>Fill out our volunteer application form with your contact information and preferred roles.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Background Check</h3>
                <p>Complete a required background check to ensure community safety (free of charge).</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Training & Orientation</h3>
                <p>Complete our comprehensive online training program at your own pace.</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h3>Start Volunteering</h3>
                <p>Begin your first shift and start making a difference in your community.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mid-page-cta">
        <div className="cta-inner">
          <h2>Ready to Make a Difference?</h2>
          <p>Join our network of dedicated volunteers who provide critical connections and support during emergencies.</p>
          <div className="cta-buttons">
            <button className="home-cta-button primary-cta">
              Apply to Volunteer Now
            </button>
            <button className="home-cta-button secondary-cta">
              Download Information Packet
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Volunteer;