// components/Home.jsx
import React, { useState, useEffect } from 'react';
import { 
  FaMapMarkedAlt,
  FaUsers,
  FaBullhorn,
  FaExchangeAlt,
  FaHeart,
  FaFirstAid,
  FaShieldAlt,
  FaHandHoldingHeart,
  FaPhoneAlt,
  FaUserPlus,
  FaBookMedical,
  FaGraduationCap,
  FaHeadset,
  FaComments,
  FaEnvelope
} from 'react-icons/fa';
import Navbar from './navbar';
import Footer from './Footer';
import './Style/Home.css';

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [animatedElements, setAnimatedElements] = useState(new Set());

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollDirection = 'down';

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Determine scroll direction
      if (scrollPosition > lastScrollY) {
        scrollDirection = 'down';
      } else if (scrollPosition < lastScrollY) {
        scrollDirection = 'up';
      }
      lastScrollY = scrollPosition;

      // 1. Fade out home content when scrolled
      if (scrollPosition > windowHeight * 0.3) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // --- 2. Scroll-In Animation Logic (Only on scroll down) ---
      
      const featureCards = document.querySelectorAll('.feature-card');
      const quickActionCards = document.querySelectorAll('.quick-action-card');
      const volunteerCards = document.querySelectorAll('.volunteer-card');
      const preparednessCards = document.querySelectorAll('.preparedness-card');
      const trainingCards = document.querySelectorAll('.training-card');
      const supportChannels = document.querySelectorAll('.support-channel');
      const featuresTitle = document.querySelector('.features-title');
      const quickActionsTitle = document.querySelector('.quick-actions-title');
      const volunteerTitle = document.querySelector('.volunteer-title');
      const preparednessTitle = document.querySelector('.preparedness-title');
      const trainingTitle = document.querySelector('.training-title');
      const supportTitle = document.querySelector('.support-title');
      const ctaElements = document.querySelectorAll('.mid-page-cta .cta-inner > *');
      const faqTitle = document.querySelector('.faq-section .features-title');
      const faqItems = document.querySelectorAll('.faq-item');

      const elementsToAnimate = [
        { el: featuresTitle, offset: 0.8 },
        { el: quickActionsTitle, offset: 0.8 },
        { el: volunteerTitle, offset: 0.8 },
        { el: preparednessTitle, offset: 0.8 },
        { el: trainingTitle, offset: 0.8 },
        { el: supportTitle, offset: 0.8 },
        { el: faqTitle, offset: 0.8 },
        // CTA Elements
        ...Array.from(ctaElements).map(el => ({ el: el.parentElement.parentElement, targetEl: el, offset: 0.7 })),
        // Feature Cards
        ...Array.from(featureCards).map(card => ({ el: card.parentElement.parentElement, targetEl: card, offset: 0.8 })),
        // Quick Action Cards
        ...Array.from(quickActionCards).map(card => ({ el: card.parentElement.parentElement, targetEl: card, offset: 0.8 })),
        // Volunteer Cards
        ...Array.from(volunteerCards).map(card => ({ el: card.parentElement.parentElement, targetEl: card, offset: 0.8 })),
        // Preparedness Cards
        ...Array.from(preparednessCards).map(card => ({ el: card.parentElement.parentElement, targetEl: card, offset: 0.8 })),
        // Training Cards
        ...Array.from(trainingCards).map(card => ({ el: card.parentElement.parentElement, targetEl: card, offset: 0.8 })),
        // Support Channels
        ...Array.from(supportChannels).map(channel => ({ el: channel.parentElement.parentElement, targetEl: channel, offset: 0.7 })),
        // FAQ Items
        ...Array.from(faqItems).map(item => ({ el: item.parentElement.parentElement, targetEl: item, offset: 0.7 }))
      ];

      elementsToAnimate.forEach((item) => {
        const triggerElement = item.el;
        const targetElement = item.targetEl || item.el;
        
        if (!triggerElement) return;

        const sectionTop = triggerElement.offsetTop;
        const sectionHeight = triggerElement.offsetHeight;
        
        // Trigger point: when element starts coming into view
        const triggerPoint = sectionTop - windowHeight + windowHeight * (1 - item.offset);

        // Reset point: when element is completely above viewport (for re-triggering)
        const resetPoint = sectionTop - windowHeight * 0.5;

        // Only animate when scrolling DOWN and element hasn't been animated yet
        if (scrollDirection === 'down' && 
            scrollPosition > triggerPoint && 
            !animatedElements.has(targetElement)) {
          
          if (!targetElement.classList.contains('visible')) {
            
            // Check for staggered elements
            if (targetElement.classList.contains('feature-card')) {
              const index = Array.from(featureCards).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 200);
            } else if (targetElement.classList.contains('quick-action-card')) {
              const index = Array.from(quickActionCards).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 150);
            } else if (targetElement.classList.contains('volunteer-card')) {
              const index = Array.from(volunteerCards).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 200);
            } else if (targetElement.classList.contains('preparedness-card')) {
              const index = Array.from(preparednessCards).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 200);
            } else if (targetElement.classList.contains('training-card')) {
              const index = Array.from(trainingCards).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 200);
            } else if (targetElement.classList.contains('support-channel')) {
              const index = Array.from(supportChannels).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 150);
            } else if (targetElement.classList.contains('home-cta-button') && targetElement.parentElement.classList.contains('cta-inner')) {
                setTimeout(() => {
                  targetElement.classList.add('visible');
                  setAnimatedElements(prev => new Set(prev).add(targetElement));
                }, 300);
            } else if (targetElement.parentElement.classList.contains('cta-inner') && targetElement.tagName === 'H2') {
                setTimeout(() => {
                  targetElement.classList.add('visible');
                  setAnimatedElements(prev => new Set(prev).add(targetElement));
                }, 0);
            } else if (targetElement.parentElement.classList.contains('cta-inner') && targetElement.tagName === 'P') {
                setTimeout(() => {
                  targetElement.classList.add('visible');
                  setAnimatedElements(prev => new Set(prev).add(targetElement));
                }, 150);
            } else if (targetElement.classList.contains('faq-item')) {
              const index = Array.from(faqItems).indexOf(targetElement);
              setTimeout(() => {
                targetElement.classList.add('visible');
                setAnimatedElements(prev => new Set(prev).add(targetElement));
              }, index * 100);
            } else {
              // Non-staggered items (Titles)
              targetElement.classList.add('visible');
              setAnimatedElements(prev => new Set(prev).add(targetElement));
            }
          }
        }

        // Reset animation when element is scrolled above viewport
        if (scrollPosition < resetPoint && animatedElements.has(targetElement)) {
          targetElement.classList.remove('visible');
          setAnimatedElements(prev => {
            const newSet = new Set(prev);
            newSet.delete(targetElement);
            return newSet;
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Initial check in case page loads with scroll
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [animatedElements]);

  const features = [
    {
      icon: <FaMapMarkedAlt />,
      title: "Map",
      number: "01",
      description: "Find and locate aid points, resources, and community services in your immediate area."
    },
    {
      icon: <FaUsers />,
      title: "Community", 
      number: "02",
      description: "Connect with neighbors, share information, and organize local mutual aid initiatives."
    },
    {
      icon: <FaBullhorn />,
      title: "Missing",
      number: "03",
      description: "Post and view alerts for missing persons or essential resources within the community."
    },
    {
      icon: <FaExchangeAlt />,
      title: "Barter",
      number: "04",
      description: "Trade skills, goods, or services directly with others without needing monetary exchange."
    },
    {
      icon: <FaHeart />,
      title: "Donation",
      number: "05",
      description: "Offer or request financial and material donations to support those in urgent need."
    }
  ];

  const quickActions = [
    {
      icon: <FaFirstAid />,
      title: "Emergency Medical",
      description: "Immediate medical assistance and first aid resources",
      color: "#cc3333"
    },
    {
      icon: <FaShieldAlt />,
      title: "Safety Shelter",
      description: "Find nearby emergency shelters and safe locations",
      color: "#667eea"
    },
    {
      icon: <FaHandHoldingHeart />,
      title: "Food & Supplies",
      description: "Access food banks and essential supplies",
      color: "#28a745"
    },
    {
      icon: <FaPhoneAlt />,
      title: "Emergency Contacts",
      description: "Critical emergency services and hotlines",
      color: "#ff6b35"
    }
  ];

  return (
    <>
      <Navbar />
      <div className={`home-content ${isScrolled ? 'fade-out' : ''}`}>
        <h2>Empowering Communities, Together.</h2>
        <p>A centralized platform to connect, share resources, and offer mutual support during times of need.</p>
        <button className="home-cta-button">
          Find Aid Now
        </button>
      </div>

      {/* Immediate Help Quick Actions */}
      <section className="quick-actions-section">
        <h2 className="quick-actions-title">Immediate Help Quick Actions</h2>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <div 
              key={index} 
              className="quick-action-card"
              style={{ '--accent-color': action.color }}
            >
              <div className="action-icon" style={{ color: action.color }}>
                {action.icon}
              </div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
              <button className="action-button">Get Help</button>
            </div>
          ))}
        </div>
      </section>

      <section className="features-section">
  <h2 className="features-title">Platform Features</h2>
  <div className="features-grid">
    {features.map((feature, index) => (
      <div 
        key={index} 
        className="feature-card"
      >
        <div className="number-badge">{feature.number}</div>
        <div className="feature-icon">{feature.icon}</div>
        <h3>{feature.title}</h3>
        <p className="feature-description">{feature.description}</p>
      </div>
    ))}
  </div>
</section>
      {/* Volunteer Recruitment */}
      <section className="volunteer-section">
        <h2 className="volunteer-title">Join Our Volunteer Team</h2>
        <p className="volunteer-subtitle">Make a difference in your community by becoming a TOGETHER AID volunteer</p>
        <div className="volunteer-grid">
          <div className="volunteer-card">
            <FaUserPlus className="volunteer-icon" />
            <h3>Community Responder</h3>
            <p>Provide immediate assistance in your local area during emergencies</p>
            <button className="volunteer-cta">Sign Up</button>
          </div>
          <div className="volunteer-card">
            <FaBookMedical className="volunteer-icon" />
            <h3>Emergency Response Coordinator</h3>
            <p>Offer medical expertise and first aid support to those in need</p>
            <button className="volunteer-cta">Sign Up</button>
          </div>
          <div className="volunteer-card">
            <FaShieldAlt className="volunteer-icon" />
            <h3>Safety Coordinator</h3>
            <p>Help organize and maintain safety protocols in your community</p>
            <button className="volunteer-cta">Sign Up</button>
          </div>
        </div>
      </section>

      {/* Disaster Preparedness */}
      <section className="preparedness-section">
        <h2 className="preparedness-title">Disaster Preparedness</h2>
        <p className="preparedness-subtitle">Be ready before disaster strikes with our comprehensive preparedness guides</p>
        <div className="preparedness-grid">
          <div className="preparedness-card">
            <h3>Emergency Kits</h3>
            <p>Learn how to build complete emergency kits for different scenarios</p>
            <ul>
              <li>72-hour survival kits</li>
              <li>Medical supplies</li>
              <li>Food and water storage</li>
            </ul>
          </div>
          <div className="preparedness-card">
            <h3>Family Plans</h3>
            <p>Create effective emergency plans for your family and loved ones</p>
            <ul>
              <li>Communication strategies</li>
              <li>Evacuation routes</li>
              <li>Meeting points</li>
            </ul>
          </div>
          <div className="preparedness-card">
            <h3>Community Drills</h3>
            <p>Participate in organized community emergency preparedness drills</p>
            <ul>
              <li>Regular training sessions</li>
              <li>Coordination exercises</li>
              <li>Skill development</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Safety Training */}
      <section className="training-section">
        <h2 className="training-title">Safety Training Programs</h2>
        <p className="training-subtitle">Enhance your emergency response skills with certified training programs</p>
        <div className="training-grid">
          <div className="training-card">
            <FaGraduationCap className="training-icon" />
            <h3>First Aid & CPR</h3>
            <p>Comprehensive first aid and CPR certification courses</p>
            <div className="training-details">
              <span className="duration">Duration: 4 hours</span>
              <span className="level">Level: Certified</span>
            </div>
            <button className="enroll-btn">Enroll Now</button>
          </div>
          <div className="training-card">
            <FaShieldAlt className="training-icon" />
            <h3>Emergency Response</h3>
            <p>Learn proper emergency response protocols and procedures</p>
            <div className="training-details">
              <span className="duration">Duration: 6 hours</span>
              <span className="level">Level: Advanced</span>
            </div>
            <button className="enroll-btn">Enroll Now</button>
          </div>
          <div className="training-card">
            <FaBookMedical className="training-icon" />
            <h3>Crisis Management</h3>
            <p>Develop skills to manage crisis situations effectively</p>
            <div className="training-details">
              <span className="duration">Duration: 8 hours</span>
              <span className="level">Level: Professional</span>
            </div>
            <button className="enroll-btn">Enroll Now</button>
          </div>
        </div>
      </section>

      {/* Multi-channel Support */}
      <section className="support-section">
        <h2 className="support-title">Multi-channel Support</h2>
        <p className="support-subtitle">We're here to help through multiple support channels</p>
        <div className="support-grid">
          <div className="support-channel">
            <FaPhoneAlt className="support-icon" />
            <h3>24/7 Hotline</h3>
            <div className="contact-info">1-800-HELP-NOW</div>
            <p>Immediate emergency assistance available round the clock</p>
          </div>
          <div className="support-channel">
            <FaComments className="support-icon" />
            <h3>Live Chat</h3>
            <div className="contact-info">Available 24/7</div>
            <p>Real-time chat support with trained professionals</p>
          </div>
          <div className="support-channel">
            <FaEnvelope className="support-icon" />
            <h3>Email Support</h3>
            <div className="contact-info">support@togetheraid.org</div>
            <p>Detailed assistance with response within 2 hours</p>
          </div>
          <div className="support-channel">
            <FaHeadset className="support-icon" />
            <h3>Community Forum</h3>
            <div className="contact-info">Online 24/7</div>
            <p>Peer-to-peer support and community knowledge sharing</p>
          </div>
        </div>
      </section>

      <section className="mid-page-cta">
        <div className="cta-inner">
          <h2>Ready to get started?</h2>
          <p>Join the TOGETHER AID community today to find or offer support in your area.</p>
          <button className="home-cta-button">
            Sign Up Now
          </button>
        </div>
      </section>

      <section className="faq-section">
        <h2 className="features-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          <details className="faq-item">
            <summary className="faq-question">How is TOGETHER AID different from other platforms?</summary>
            <p className="faq-answer">We focus purely on localized, neighbor-to-neighbor mutual aid, including specialized features for Barter, Missing alerts, and live Map support.</p>
          </details>
          <details className="faq-item">
            <summary className="faq-question">Is my personal information secure?</summary>
            <p className="faq-answer">Security and privacy are our top priority. We use end-to-end encryption for all direct communications and never share personal location data without your explicit permission.</p>
          </details>
          <details className="faq-item">
            <summary className="faq-question">How do I verify a donation request?</summary>
            <p className="faq-answer">Our Community moderators review requests for legitimacy. We encourage all users to use caution and only donate what they are comfortable with.</p>
          </details>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Home;