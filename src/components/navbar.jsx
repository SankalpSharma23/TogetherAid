import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import './Style/navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const location = useLocation();

  const menuWrapperRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const panelRef = useRef(null);
  const preLayersRef = useRef([]);
  const plusHRef = useRef(null);
  const plusVRef = useRef(null);
  const iconRef = useRef(null);
  const textInnerRef = useRef(null);
  const itemLabelsRef = useRef([]);
  const numberElsRef = useRef([]);
  const socialTitleRef = useRef(null);
  const socialLinksRef = useRef([]);
  const lotteryLineRef = useRef(null);

  const position = "right";
  const offscreen = position === "left" ? -100 : 100;

  const menuItems = [
    { href: "/", label: "Home", index: 1 },
    { href: "/map", label: "Map", index: 2 },
    { href: "/community", label: "Community", index: 3 },
    { href: "/missing", label: "Missing", index: 4 },
    { href: "/barter", label: "Barter", index: 5 },
    { href: "/donation", label: "Donation", index: 6 },
    { href: "/volunteer", label: "Volunteer", index: 7 },
    { href: "/setting", label: "Setting", index: 8 }
  ];

  const socialItems = [
    { href: "https://twitter.com", label: "Twitter" },
    { href: "https://www.facebook.com/", label: "Facebook" },
    { href: "https://www.instagram.com/", label: "Instagram" },
  ];

  useEffect(() => {
    gsap.set(preLayersRef.current, { xPercent: offscreen, visibility: 'visible' });
    gsap.set(panelRef.current, { xPercent: offscreen });
    gsap.set(plusHRef.current, { transformOrigin: '50% 50%', rotate: 0 });
    gsap.set(plusVRef.current, { transformOrigin: '50% 50%', rotate: 90 });
    gsap.set(iconRef.current, { rotate: 0, transformOrigin: '50% 50%' });
    gsap.set(textInnerRef.current, { yPercent: 0 });
    gsap.set(toggleBtnRef.current, { color: '#fff' });
    
    gsap.set(itemLabelsRef.current, { yPercent: 100, opacity: 0 });
    gsap.set(numberElsRef.current, { '--sm-num-opacity': 0 });
    gsap.set(socialTitleRef.current, { opacity: 0, y: 20 });
    gsap.set(socialLinksRef.current, { y: 25, opacity: 0 });
  }, [offscreen]);

  // Close menu when route changes
  useEffect(() => {
    if (isOpen) {
      toggleMenu();
    }
  }, [location]);

  const buildOpenTimeline = () => {
    const tl = gsap.timeline({ paused: true });
    
    tl.set(panelRef.current, { visibility: 'visible' });
    
    preLayersRef.current.forEach((layer, i) => {
      tl.to(layer, { 
        xPercent: 0, 
        duration: 0.5, 
        ease: 'power4.out' 
      }, i * 0.07);
    });
    
    const lastTime = preLayersRef.current.length ? (preLayersRef.current.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (preLayersRef.current.length ? 0.08 : 0);
    
    tl.to(panelRef.current, { 
      xPercent: 0, 
      duration: 0.65, 
      ease: 'power4.out' 
    }, panelInsertTime);
    
    tl.to(lotteryLineRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    }, panelInsertTime + 0.2);
    
    if (itemLabelsRef.current.length) {
      const itemsStart = panelInsertTime + 0.65 * 0.15;
      
      tl.to(itemLabelsRef.current, {
        yPercent: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'back.out(1.7)',
        stagger: { 
          each: 0.13, 
          from: "end",
          ease: 'power2.inOut'
        }
      }, itemsStart);
      
      if (numberElsRef.current.length) {
        tl.to(numberElsRef.current, {
          duration: 0.6,
          ease: 'power2.out',
          '--sm-num-opacity': 1,
          stagger: { each: 0.08, from: 'start' }
        }, itemsStart + 0.1);
      }
    }
    
    if (socialTitleRef.current || socialLinksRef.current.length) {
      const socialsStart = panelInsertTime + 0.65 * 0.4;
      
      if (socialTitleRef.current) {
        tl.to(socialTitleRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        }, socialsStart);
      }
      
      if (socialLinksRef.current.length) {
        tl.to(socialLinksRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          stagger: { each: 0.08, from: 'start' }
        }, socialsStart + 0.04);
      }
    }
    
    tl.to(lotteryLineRef.current, {
      opacity: 0,
      duration: 0.2,
      ease: 'power2.in'
    }, panelInsertTime + 0.5);
    
    return tl;
  };

  const buildCloseTimeline = () => {
    const tl = gsap.timeline({ paused: true });
    
    tl.to(lotteryLineRef.current, {
      opacity: 1,
      duration: 0.3,
      ease: 'power2.out'
    }, 0);
    
    if (itemLabelsRef.current.length) {
      tl.to(itemLabelsRef.current, {
        yPercent: -100,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.in',
        stagger: { 
          each: 0.1, 
          from: "start",
          ease: 'power2.inOut'
        }
      }, 0.1);
      
      if (numberElsRef.current.length) {
        tl.to(numberElsRef.current, {
          duration: 0.4,
          ease: 'power2.in',
          '--sm-num-opacity': 0,
          stagger: { each: 0.05, from: 'start' }
        }, 0.1);
      }
    }
    
    if (socialTitleRef.current || socialLinksRef.current.length) {
      if (socialTitleRef.current) {
        tl.to(socialTitleRef.current, {
          opacity: 0,
          y: 20,
          duration: 0.4,
          ease: 'power2.in'
        }, 0.2);
      }
      
      if (socialLinksRef.current.length) {
        tl.to(socialLinksRef.current, {
          y: 25,
          opacity: 0,
          duration: 0.45,
          ease: 'power3.in',
          stagger: { each: 0.05, from: 'start' }
        }, 0.2);
      }
    }
    
    tl.to(lotteryLineRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in'
    }, 0.4);
    
    const all = [...preLayersRef.current, panelRef.current];
    tl.to(all, {
      xPercent: offscreen, 
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.05
    }, 0.5);
    
    tl.set(panelRef.current, { visibility: 'hidden' }, 1.1);
    
    return tl;
  };

  const playOpen = () => {
    if (isBusy) return;
    setIsBusy(true);
    
    gsap.set(itemLabelsRef.current, { yPercent: 100, opacity: 0 });
    gsap.set(numberElsRef.current, { '--sm-num-opacity': 0 });
    gsap.set(socialTitleRef.current, { opacity: 0, y: 20 });
    gsap.set(socialLinksRef.current, { y: 25, opacity: 0 });
    
    const tl = buildOpenTimeline();
    tl.play();
    
    tl.eventCallback('onComplete', () => {
      setIsBusy(false);
    });
  };

  const playClose = () => {
    if (isBusy) return;
    setIsBusy(true);
    
    const tl = buildCloseTimeline();
    tl.play();
    
    tl.eventCallback('onComplete', () => {
      setIsBusy(false);
      panelRef.current.classList.remove('active');
    });
  };

  const animateIcon = (opening) => {
    if (opening) {
      gsap.to(plusHRef.current, { 
        rotate: 45, 
        duration: 0.5, 
        ease: 'power4.out',
        color: '#000'
      });
      gsap.to(plusVRef.current, { 
        rotate: 135, 
        duration: 0.5, 
        ease: 'power4.out',
        color: '#000'
      });
    } else {
      gsap.to(plusHRef.current, { 
        rotate: 0, 
        duration: 0.5, 
        ease: 'power4.out',
        color: '#fff'
      });
      gsap.to(plusVRef.current, { 
        rotate: 90, 
        duration: 0.5, 
        ease: 'power4.out',
        color: '#fff'
      });
    }
  };

  const animateText = (opening) => {
    const targetPercent = opening ? -50 : 0;
    gsap.to(textInnerRef.current, {
      yPercent: targetPercent,
      duration: 0.2,
      ease: 'power4.out'
    });
  };

  const toggleMenu = () => {
    if (isBusy) return;
    
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);

    toggleBtnRef.current.setAttribute('aria-expanded', newIsOpen);
    toggleBtnRef.current.setAttribute('aria-label', newIsOpen ? 'Close menu' : 'Open menu');
    panelRef.current.setAttribute('aria-hidden', !newIsOpen);

    if (newIsOpen) {
      panelRef.current.classList.add('active');
      playOpen();
    } else {
      playClose();
      setTimeout(() => {
        panelRef.current.classList.remove('active');
      }, 1100);
    }
    
    animateIcon(newIsOpen);
    animateText(newIsOpen);
  };

  const handleMenuItemClick = () => {
    if (isOpen) {
      toggleMenu();
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && 
          menuWrapperRef.current && 
          !menuWrapperRef.current.contains(event.target) && 
          !event.target.closest('.staggered-menu-panel')) {
        toggleMenu();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isOpen) {
        toggleMenu();
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isOpen]);

  return (
    <div className="staggered-menu-wrapper" data-position="right" ref={menuWrapperRef}>
      <div className="sm-prelayers" aria-hidden="true">
        <div 
          className="sm-prelayer" 
          style={{ background: '#B19EEF' }}
          ref={el => preLayersRef.current[0] = el}
        ></div>
        <div 
          className="sm-prelayer" 
          style={{ background: '#5227FF' }}
          ref={el => preLayersRef.current[1] = el}
        ></div>
      </div>
      
      <header className="staggered-menu-header" aria-label="Main navigation header">
        <div className="sm-logo">
          <Link to="/" className="logo-container" onClick={handleMenuItemClick}>
            <div className="logo-icon">
              <i className="fas fa-shield-alt"></i>
            </div>
            <h1 className="logo-text">TOGETHER AID</h1>
          </Link>
        </div>
        
        <button 
          className="sm-toggle" 
          aria-label="Open menu" 
          aria-expanded="false" 
          aria-controls="staggered-menu-panel" 
          type="button"
          onClick={toggleMenu}
          ref={toggleBtnRef}
        >
          <span className="sm-toggle-textWrap" aria-hidden="true">
            <span className="sm-toggle-textInner" ref={textInnerRef}>
              <span className="sm-toggle-line">Menu</span>
              <span className="sm-toggle-line" style={{ color: 'black' }}>Close</span>
            </span>
          </span>
          <span className="sm-icon" aria-hidden="true" ref={iconRef}>
            <span className="sm-icon-line" ref={plusHRef}></span>
            <span className="sm-icon-line sm-icon-line-v" ref={plusVRef}></span>
          </span>
        </button>
      </header>

      <aside 
        id="staggered-menu-panel" 
        className="staggered-menu-panel" 
        aria-hidden="true"
        ref={panelRef}
      >
        <div className="lottery-line" ref={lotteryLineRef}></div>
        <div className="sm-panel-inner">
          <ul className="sm-panel-list" role="list" data-numbering="true">
            {menuItems.map((item, index) => (
              <li className="sm-panel-itemWrap" key={item.href}>
                <Link 
                  className={`sm-panel-item ${location.pathname === item.href ? 'active' : ''}`}
                  to={item.href}
                  aria-label={`Go to ${item.label.toLowerCase()} page`}
                  data-index={item.index}
                  ref={el => numberElsRef.current[index] = el}
                  onClick={handleMenuItemClick}
                >
                  <span 
                    className="sm-panel-itemLabel"
                    ref={el => itemLabelsRef.current[index] = el}
                  >
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="sm-socials" aria-label="Social links">
            <h3 className="sm-socials-title" ref={socialTitleRef}>Socials</h3>
            <ul className="sm-socials-list" role="list">
              {socialItems.map((social, index) => (
                <li className="sm-socials-item" key={social.href}>
                  <a 
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm-socials-link"
                    ref={el => socialLinksRef.current[index] = el}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Navbar;