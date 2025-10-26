// Missing.jsx
import React, { useState, useEffect, useRef } from 'react';
import { 
  FaSearch, 
  FaMapMarkerAlt, 
  FaCalendarAlt,
  FaUser,
  FaPhone,
  FaExclamationTriangle,
  FaShare,
  FaHeart,
  FaEye,
  FaRunning,
  FaClock
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Missing.css';

// Import images from assets folder
// Use direct imports instead of require
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';

const Missing = () => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const scrollContainerRef = useRef(null);

  // Form states for validation
  const [sightingForm, setSightingForm] = useState({
    name: '',
    contact: '',
    location: '',
    datetime: ''
  });
  const [sightingErrors, setSightingErrors] = useState({});

  const [missingForm, setMissingForm] = useState({
    name: '',
    age: '',
    gender: '',
    location: '',
    contactNumber: '',
    email: '',
    photo: null
  });
  const [missingErrors, setMissingErrors] = useState({});
  const [photoPreview, setPhotoPreview] = useState(null);

  // Function to get appropriate image based on gender
  const getPersonImage = (person) => {
    if (person.gender.toLowerCase() === 'female') {
      return img2;
    } else {
      return img1;
    }
  };

  // Enhanced demo data for missing persons
  const missingPersons = [
    {
      id: 1,
      name: "Sarah Johnson",
      age: 28,
      gender: "Female",
      lastSeen: "Central Park, New York",
      date: "2024-01-15",
      time: "14:30",
      description: "Last seen wearing blue jeans and a red jacket. Has a small tattoo on left wrist.",
      height: "5'6\"",
      eyes: "Brown",
      hair: "Blonde",
      distinguishingFeatures: ["Tattoo on left wrist", "Small scar above right eyebrow"],
      clothing: "Red jacket, blue jeans, white sneakers",
      category: "recent",
      urgency: "high",
      contact: "1-800-555-0199",
      daysMissing: 5
    },
    {
      id: 2,
      name: "Michael Chen",
      age: 45,
      gender: "Male",
      lastSeen: "Downtown Seattle",
      date: "2024-01-10",
      time: "08:15",
      description: "Wearing business attire, carries a black briefcase. May be disoriented.",
      height: "5'11\"",
      eyes: "Brown",
      hair: "Black",
      distinguishingFeatures: ["Glasses", "Birthmark on right cheek"],
      clothing: "Gray suit, white shirt, black shoes",
      category: "recent",
      urgency: "medium",
      contact: "1-800-555-0198",
      daysMissing: 10
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      age: 16,
      gender: "Female",
      lastSeen: "School Campus, Boston",
      date: "2024-01-18",
      time: "15:45",
      description: "School uniform, brown hair in ponytail. Carrying a pink backpack.",
      height: "5'4\"",
      eyes: "Hazel",
      hair: "Brown",
      distinguishingFeatures: ["Braces", "Freckles"],
      clothing: "School uniform",
      category: "child",
      urgency: "high",
      contact: "1-800-555-0197",
      daysMissing: 2
    },
    {
      id: 4,
      name: "David Thompson",
      age: 72,
      gender: "Male",
      lastSeen: "Local Grocery, Chicago",
      date: "2024-01-12",
      time: "10:00",
      description: "Wearing a brown coat and using a walking cane. May need medication.",
      height: "5'9\"",
      eyes: "Blue",
      hair: "Gray",
      distinguishingFeatures: ["Walking cane", "Hearing aid"],
      clothing: "Brown coat, tan pants",
      category: "senior",
      urgency: "high",
      contact: "1-800-555-0196",
      daysMissing: 8
    },
    {
      id: 5,
      name: "Lisa Williams",
      age: 32,
      gender: "Female",
      lastSeen: "Bus Station, Miami",
      date: "2024-01-20",
      time: "19:30",
      description: "Pregnant, last seen in floral dress. Carrying a small duffel bag.",
      height: "5'7\"",
      eyes: "Green",
      hair: "Black",
      distinguishingFeatures: ["Pregnant", "Rose tattoo on ankle"],
      clothing: "Floral dress, sandals",
      category: "recent",
      urgency: "high",
      contact: "1-800-555-0195",
      daysMissing: 0
    },
    {
      id: 6,
      name: "Robert Kim",
      age: 8,
      gender: "Male",
      lastSeen: "Playground, San Francisco",
      date: "2024-01-22",
      time: "16:00",
      description: "Wearing superhero t-shirt and blue shorts. Has small scar above left eyebrow.",
      height: "4'2\"",
      eyes: "Brown",
      hair: "Black",
      distinguishingFeatures: ["Scar above eyebrow", "Missing tooth"],
      clothing: "Superhero t-shirt, blue shorts",
      category: "child",
      urgency: "high",
      contact: "1-800-555-0194",
      daysMissing: 0
    },
    {
      id: 7,
      name: "Maria Garcia",
      age: 25,
      gender: "Female",
      lastSeen: "University Library, Austin",
      date: "2024-01-14",
      time: "21:00",
      description: "Glasses, curly black hair. Carrying textbooks and laptop bag.",
      height: "5'5\"",
      eyes: "Brown",
      hair: "Black",
      distinguishingFeatures: ["Red glasses", "Nose piercing"],
      clothing: "Jeans, hoodie, backpack",
      category: "student",
      urgency: "medium",
      contact: "1-800-555-0193",
      daysMissing: 6
    },
    {
      id: 8,
      name: "James Wilson",
      age: 55,
      gender: "Male",
      lastSeen: "Hiking Trail, Denver",
      date: "2024-01-16",
      time: "11:00",
      description: "Experienced hiker, wearing outdoor gear. May be injured.",
      height: "6'0\"",
      eyes: "Blue",
      hair: "Brown",
      distinguishingFeatures: ["Beard", "Tattoo on right arm"],
      clothing: "Hiking boots, cargo pants",
      category: "outdoor",
      urgency: "high",
      contact: "1-800-555-0192",
      daysMissing: 4
    }
  ];

  // Infinite auto-scroll effect
  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    let animationId;
    const scrollSpeed = 0.8; // pixels per frame

    const autoScroll = () => {
      if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth / 2) {
        scrollContainer.scrollLeft = 0;
      } else {
        scrollContainer.scrollLeft += scrollSpeed;
      }
      animationId = requestAnimationFrame(autoScroll);
    };

    animationId = requestAnimationFrame(autoScroll);

    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      animationId = requestAnimationFrame(autoScroll);
    };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
      scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  // Filter logic
  const filteredPersons = missingPersons.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.lastSeen.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesFilter = false;
    
    if (activeFilter === 'all') {
      matchesFilter = true;
    } else if (activeFilter === 'male' || activeFilter === 'female') {
      matchesFilter = person.gender.toLowerCase() === activeFilter;
    } else {
      matchesFilter = person.category === activeFilter;
    }
    
    return matchesSearch && matchesFilter;
  });

  const categories = [
    { value: 'all', label: 'All Cases', color: '#667eea' },
    { value: 'recent', label: 'Recent', color: '#4a90e2' },
    { value: 'child', label: 'Children', color: '#e74c3c' },
    { value: 'senior', label: 'Seniors', color: '#9b59b6' },
    { value: 'student', label: 'Students', color: '#3498db' },
    { value: 'male', label: 'Male', color: '#27ae60' },
    { value: 'female', label: 'Female', color: '#e84393' }
  ];

  // Validation functions
  const validateName = (name) => {
    const trimmed = name.trim();
    if (trimmed.length === 0) {
      return 'Name is required';
    }
    if (trimmed.length < 3) {
      return 'Name must be at least 3 characters long';
    }
    if (!/^[A-Za-z\s]+$/.test(trimmed)) {
      return 'Name can only contain letters and spaces';
    }
    return '';
  };

  const validateRequired = (value, fieldName) => {
    if (!value || value.trim().length === 0) {
      return `${fieldName} is required`;
    }
    return '';
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();
    if (trimmed.length === 0) {
      return 'Email is required';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Please enter a valid email address';
    }
    return '';
  };

  const validatePhone = (phone) => {
    const trimmed = phone.trim();
    if (trimmed.length === 0) {
      return 'Phone number is required';
    }
    if (!/^[\+]?[1-9][\d]{0,15}$|^[\+]?[(]?[\d\s\-\(\)]{10,}$/.test(trimmed.replace(/[\s\-\(\)]/g, ''))) {
      return 'Please enter a valid phone number';
    }
    return '';
  };

  const handleReportSighting = (person) => {
    setSelectedPerson(person);
    setShowReportModal(true);
    setSightingForm({
      name: '',
      contact: '',
      location: '',
      datetime: ''
    });
    setSightingErrors({});
  };

  const handleSightingChange = (field, value) => {
    setSightingForm(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (sightingErrors[field]) {
      setSightingErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSubmitSighting = (e) => {
    e.preventDefault();
    
    const errors = {};
    errors.name = validateName(sightingForm.name);
    errors.contact = validateRequired(sightingForm.contact, 'Contact information');
    errors.location = validateRequired(sightingForm.location, 'Location');
    errors.datetime = validateRequired(sightingForm.datetime, 'Date and time');

    setSightingErrors(errors);

    if (Object.values(errors).some(error => error !== '')) {
      return;
    }

    alert(`Thank you for reporting a sighting of ${selectedPerson.name}. Our team will follow up immediately.`);
    setShowReportModal(false);
    setSelectedPerson(null);
    setSightingForm({
      name: '',
      contact: '',
      location: '',
      datetime: ''
    });
  };

  const handleMissingChange = (field, value) => {
    setMissingForm(prev => ({
      ...prev,
      [field]: value
    }));
    
    if (missingErrors[field]) {
      setMissingErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!validTypes.includes(file.type)) {
        setMissingErrors(prev => ({
          ...prev,
          photo: 'Please upload a valid image (JPEG, PNG, GIF)'
        }));
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        setMissingErrors(prev => ({
          ...prev,
          photo: 'Image size must be less than 5MB'
        }));
        return;
      }

      setMissingForm(prev => ({
        ...prev,
        photo: file
      }));

      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target.result);
      };
      reader.readAsDataURL(file);

      if (missingErrors.photo) {
        setMissingErrors(prev => ({
          ...prev,
          photo: ''
        }));
      }
    }
  };

  const handleAddMissingPerson = (e) => {
    e.preventDefault();
    
    const errors = {};
    errors.name = validateName(missingForm.name);
    errors.age = validateRequired(missingForm.age, 'Age');
    errors.gender = validateRequired(missingForm.gender, 'Gender');
    errors.location = validateRequired(missingForm.location, 'Last seen location');
    errors.contactNumber = validatePhone(missingForm.contactNumber);
    errors.email = validateEmail(missingForm.email);
    errors.photo = missingForm.photo ? '' : 'Photo is required';

    setMissingErrors(errors);

    if (Object.values(errors).some(error => error !== '')) {
      return;
    }

    const formData = new FormData();
    formData.append('name', missingForm.name.trim());
    formData.append('age', missingForm.age);
    formData.append('gender', missingForm.gender);
    formData.append('location', missingForm.location.trim());
    formData.append('contactNumber', missingForm.contactNumber.trim());
    formData.append('email', missingForm.email.trim());
    formData.append('photo', missingForm.photo);

    alert('Thank you for reporting a missing person. Our team will review the information and contact you shortly.');
    setShowAddModal(false);
    setMissingForm({
      name: '',
      age: '',
      gender: '',
      location: '',
      contactNumber: '',
      email: '',
      photo: null
    });
    setPhotoPreview(null);
  };

  const getUrgencyColor = (urgency) => {
    switch (urgency) {
      case 'high': return '#e74c3c';
      case 'medium': return '#f39c12';
      case 'low': return '#27ae60';
      default: return '#95a5a6';
    }
  };

  const getDaysMissingText = (days) => {
    if (days === 0) return 'Today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
  };

  const closeReportModal = () => {
    setShowReportModal(false);
    setSightingErrors({});
  };

  const closeAddModal = () => {
    setShowAddModal(false);
    setMissingErrors({});
    setPhotoPreview(null);
  };

  return (
    <div className="missing-page">
      <Navbar />
      
      <main className="missing-main">
        <section className="missing-hero">
          <div className="missing-container">
            <div className="hero-content">
              <div className="purpose-statement">
                <h1>Help Find Missing Loved Ones</h1>
                <div className="purpose-description">
                  <p>
                   Connects communities to help locate missing persons quickly and safely. 
                    Every second counts when someone is missing, and your awareness can make the difference 
                    in reuniting families and ensuring everyone's safety.
                  </p>
                  
                  <div className="hero-statistics">
                    <div className="stat-item">
                      <span className="stat-number">500+</span>
                      <span className="stat-label">Cases Resolved</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">24/7</span>
                      <span className="stat-label">Active Monitoring</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-number">10K+</span>
                      <span className="stat-label">Community Members</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="hero-actions">
                <button 
                  className="cta-button primary"
                  onClick={() => {
                    setShowAddModal(true);
                    setMissingForm({
                      name: '',
                      age: '',
                      gender: '',
                      location: '',
                      contactNumber: '',
                      email: '',
                      photo: null
                    });
                    setMissingErrors({});
                    setPhotoPreview(null);
                  }}
                >
                  <FaExclamationTriangle /> Report Missing Person
                </button>
                <button 
                  className="cta-button secondary"
                  onClick={() => document.querySelector('.scrolling-section').scrollIntoView({ behavior: 'smooth' })}
                >
                  View Active Cases
                </button>
              </div>
          </div>
        </section>

        <section className="search-section">
          <div className="missing-container">
            <div className="search-header">
              <h2>Search Missing Persons</h2>
              <p>Use the search and filters to find specific cases</p>
            </div>
            <div className="search-filter-container">
              <div className="search-box">
                <FaSearch className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
              </div>
              <div className="category-filters">
                {categories.map(category => (
                  <button
                    key={category.value}
                    className={`filter-btn ${activeFilter === category.value ? 'active' : ''}`}
                    onClick={() => setActiveFilter(category.value)}
                    style={{ '--filter-color': category.color }}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="scrolling-section">
          <div className="missing-container">
            <div className="scrolling-header">
              <h2>Active Missing Persons Cases</h2>
              <p>Scroll through active cases. Hover to pause automatic scrolling.</p>
            </div>
            
            <div 
              className="scrolling-cards-container"
              ref={scrollContainerRef}
            >
              <div className="scrolling-cards-track">
                {filteredPersons.map((person, index) => (
                  <div 
                    key={person.id} 
                    className="person-card"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="card-inner">
                      <div className="card-front">
                        <div className="card-image-section">
                          <img 
                            src={getPersonImage(person)} 
                            alt={person.name}
                            className="person-image"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                         
                          <div 
                            className="urgency-indicator"
                            style={{ backgroundColor: getUrgencyColor(person.urgency) }}
                          ></div>
                        </div>
                        
                        <div className="card-details-section">
                          <h3>{person.name}</h3>
                          
                          <div className="detail-item">
                            <FaUser className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Age</span>
                              <span className="detail-value">{person.age} years</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <span className="detail-icon">⚤</span>
                            <div className="detail-content">
                              <span className="detail-label">Gender</span>
                              <span className="detail-value">{person.gender}</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <FaMapMarkerAlt className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Last Seen</span>
                              <span className="detail-value">{person.lastSeen}</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <FaClock className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Missing Since</span>
                              <span className="detail-value">{getDaysMissingText(person.daysMissing)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="card-back">
                        <div className="description-header">
                          <h4>Physical Description</h4>
                          <p>How {person.name.split(' ')[0]} looks</p>
                        </div>
                        
                        <div className="description-content">
                          <div className="description-section">
                            <h5>Appearance</h5>
                            <p>{person.description}</p>
                          </div>
                          
                          <div className="physical-details">
                            <div className="physical-detail">
                              <span className="label">Height:</span>
                              <span className="value">{person.height}</span>
                            </div>
                            <div className="physical-detail">
                              <span className="label">Eyes:</span>
                              <span className="value">{person.eyes}</span>
                            </div>
                            <div className="physical-detail">
                              <span className="label">Hair:</span>
                              <span className="value">{person.hair}</span>
                            </div>
                          </div>
                          
                          {person.clothing && (
                            <div className="description-section">
                              <h5>Clothing</h5>
                              <p>{person.clothing}</p>
                            </div>
                          )}
                          
                          {person.distinguishingFeatures.length > 0 && (
                            <div className="description-section">
                              <h5>Identifying Features</h5>
                              <div className="features-list">
                                {person.distinguishingFeatures.map((feature, idx) => (
                                  <div key={idx} className="feature-item">
                                    <span className="feature-bullet">•</span>
                                    <span>{feature}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          
                          <button 
                            className="report-sighting-btn"
                            onClick={() => handleReportSighting(person)}
                          >
                            <FaExclamationTriangle /> Report Sighting
                          </button>
                          
                          <div className="contact-info-back">
                            <FaPhone className="contact-icon" />
                            <span>Contact: {person.contact}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                {filteredPersons.map((person, index) => (
                  <div 
                    key={`duplicate-${person.id}`} 
                    className="person-card duplicate"
                    style={{ animationDelay: `${(index + filteredPersons.length) * 0.1}s` }}
                  >
                    <div className="card-inner">
                      <div className="card-front">
                        <div className="card-image-section">
                          <img 
                            src={getPersonImage(person)} 
                            alt={person.name}
                            className="person-image"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          
                          <div 
                            className="urgency-indicator"
                            style={{ backgroundColor: getUrgencyColor(person.urgency) }}
                          ></div>
                        </div>
                        
                        <div className="card-details-section">
                          <h3>{person.name}</h3>
                          
                          <div className="detail-item">
                            <FaUser className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Age</span>
                              <span className="detail-value">{person.age} years</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <span className="detail-icon">⚤</span>
                            <div className="detail-content">
                              <span className="detail-label">Gender</span>
                              <span className="detail-value">{person.gender}</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <FaMapMarkerAlt className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Last Seen</span>
                              <span className="detail-value">{person.lastSeen}</span>
                            </div>
                          </div>
                          
                          <div className="detail-item">
                            <FaClock className="detail-icon" />
                            <div className="detail-content">
                              <span className="detail-label">Missing Since</span>
                              <span className="detail-value">{getDaysMissingText(person.daysMissing)}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {filteredPersons.length === 0 && (
              <div className="no-results">
                <FaSearch size={48} />
                <h3>No cases found</h3>
                <p>Try adjusting your search criteria</p>
              </div>
            )}
          </div>
        </section>

        <section className="emergency-section">
          <div className="missing-container">
            <div className="emergency-content">
              <div className="emergency-info">
                <h2>Emergency Contact Information</h2>
                <p>If you have immediate information about someone's safety, contact authorities first.</p>
                <div className="emergency-contacts">
                  <div className="contact-item">
                    <strong>Police Emergency</strong>
                    <span>100</span>
                  </div>
                  <div className="contact-item">
                    <strong>Children Help Line Number</strong>
                    <span>1098</span>
                  </div>
                  <div className="contact-item">
                    <strong>Women Help line Number</strong>
                    <span>181</span>
                  </div>
                  <div className="contact-item">
                    <strong>Ambulance</strong>
                    <span>112</span>
                  </div>
                </div>
              </div>
              <div className="emergency-actions">
                <button className="emergency-btn">
                  <FaExclamationTriangle /> Immediate Help
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {showReportModal && selectedPerson && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={closeReportModal}>×</button>
            <h2>Report Sighting of {selectedPerson.name}</h2>
            <form onSubmit={handleSubmitSighting}>
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Full name" 
                  value={sightingForm.name}
                  onChange={(e) => handleSightingChange('name', e.target.value)}
                  className={sightingErrors.name ? 'error' : ''}
                />
                {sightingErrors.name && <span className="error-message">{sightingErrors.name}</span>}
              </div>
              <div className="form-group">
                <label>Contact Information</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Phone or email" 
                  value={sightingForm.contact}
                  onChange={(e) => handleSightingChange('contact', e.target.value)}
                  className={sightingErrors.contact ? 'error' : ''}
                />
                {sightingErrors.contact && <span className="error-message">{sightingErrors.contact}</span>}
              </div>
              <div className="form-group">
                <label>Location Seen</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Where did you see them?" 
                  value={sightingForm.location}
                  onChange={(e) => handleSightingChange('location', e.target.value)}
                  className={sightingErrors.location ? 'error' : ''}
                />
                {sightingErrors.location && <span className="error-message">{sightingErrors.location}</span>}
              </div>
              <div className="form-group">
                <label>Date and Time</label>
                <input 
                  type="datetime-local" 
                  required 
                  value={sightingForm.datetime}
                  onChange={(e) => handleSightingChange('datetime', e.target.value)}
                  className={sightingErrors.datetime ? 'error' : ''}
                />
                {sightingErrors.datetime && <span className="error-message">{sightingErrors.datetime}</span>}
              </div>
              <div className="form-actions">
                <button type="button" onClick={closeReportModal}>Cancel</button>
                <button type="submit">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={closeAddModal}>×</button>
            <h2>Report Missing Person</h2>
            <form onSubmit={handleAddMissingPerson}>
              <div className="form-group">
                <label>Upload Photo *</label>
                <div className="photo-upload-container">
                  <div className="photo-preview">
                    {photoPreview ? (
                      <img src={photoPreview} alt="Preview" className="photo-preview-image" />
                    ) : (
                      <div className="photo-placeholder">
                        <FaUser size={24} />
                        <span>No photo selected</span>
                      </div>
                    )}
                  </div>
                  <input
                    type="file"
                    id="photo-upload"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="photo-input"
                  />
                  <label htmlFor="photo-upload" className="photo-upload-btn">
                    Choose Photo
                  </label>
                  {missingErrors.photo && <span className="error-message">{missingErrors.photo}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Missing Person's Name *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Full name" 
                  value={missingForm.name}
                  onChange={(e) => handleMissingChange('name', e.target.value)}
                  className={missingErrors.name ? 'error' : ''}
                />
                {missingErrors.name && <span className="error-message">{missingErrors.name}</span>}
              </div>
              
              <div className="form-group">
                <label>Age *</label>
                <input 
                  type="number" 
                  required 
                  placeholder="Age" 
                  value={missingForm.age}
                  onChange={(e) => handleMissingChange('age', e.target.value)}
                  className={missingErrors.age ? 'error' : ''}
                  min="1"
                  max="120"
                />
                {missingErrors.age && <span className="error-message">{missingErrors.age}</span>}
              </div>
              
              <div className="form-group">
                <label>Gender *</label>
                <select 
                  required
                  value={missingForm.gender}
                  onChange={(e) => handleMissingChange('gender', e.target.value)}
                  className={missingErrors.gender ? 'error' : ''}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {missingErrors.gender && <span className="error-message">{missingErrors.gender}</span>}
              </div>
              
              <div className="form-group">
                <label>Last Seen Location *</label>
                <input 
                  type="text" 
                  required 
                  placeholder="Location where they were last seen" 
                  value={missingForm.location}
                  onChange={(e) => handleMissingChange('location', e.target.value)}
                  className={missingErrors.location ? 'error' : ''}
                />
                {missingErrors.location && <span className="error-message">{missingErrors.location}</span>}
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Your Phone Number *</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="Your contact number" 
                    value={missingForm.contactNumber}
                    onChange={(e) => handleMissingChange('contactNumber', e.target.value)}
                    className={missingErrors.contactNumber ? 'error' : ''}
                  />
                  {missingErrors.contactNumber && <span className="error-message">{missingErrors.contactNumber}</span>}
                </div>
                
                <div className="form-group">
                  <label>Your Email *</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="Your email address" 
                    value={missingForm.email}
                    onChange={(e) => handleMissingChange('email', e.target.value)}
                    className={missingErrors.email ? 'error' : ''}
                  />
                  {missingErrors.email && <span className="error-message">{missingErrors.email}</span>}
                </div>
              </div>
              
              <div className="form-actions">
                <button type="button" onClick={closeAddModal}>Cancel</button>
                <button type="submit">Submit Report</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Missing;