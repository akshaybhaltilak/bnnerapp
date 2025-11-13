import React, { useState, useEffect } from 'react';

const ElectionCampaign = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Detect scroll for header styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isMobileMenuOpen && !event.target.closest('.mobile-menu') && !event.target.closest('.menu-toggle')) {
        setIsMobileMenuOpen(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  const candidate = {
    name: "श्री. राजेश कुमार पाटील",
    position: "नगरपरिषद उमेदवार २०२५",
    slogan: "विकास, समृद्धी आणि सर्वांगीण प्रगती",
    about: "श्री. राजेश पाटील यांनी आपल्या समाजासाठी निस्वार्थ सेवा बजावली आहे. त्यांचे नेतृत्व आणि समर्पणामुळे समाजाच्या विकासात महत्त्वपूर्ण योगदान दिले आहे. ते सर्वांसाठी समान विकासाच्या ध्यासात रुजू आहेत.",
    highlights: [
      { icon: "⭐", title: "२०+ वर्षे अनुभव", desc: "समाजसेवा क्षेत्रात" },
      { icon: "👥", title: "जनतेचा नेता", desc: "लोकांच्या हितासाठी समर्पित" },
      { icon: "🎯", title: "विकासाचे धनी", desc: "सर्वांगीण प्रगती" },
      { icon: "💪", title: "मजबूत नेतृत्व", desc: "विश्वासार्ह आणि सक्षम" }
    ],
    leadership: [
      { text: "सदस्य: नगरपरिषद शिक्षण समिती २०२२-२३" },
      { text: "अध्यक्ष: नगर विकास समिती २०२१-२२" },
      { text: "संयोजक: स्वच्छता अभियान २०२०-२१" },
      { text: "सल्लागार: युवा कल्याण मंडळ २०१९-२०" }
    ],
    promises: [
      "प्रत्येक घरात स्वच्छ पाणी पुरवठा",
      "रस्ते आणि दिव्यांची सोय",
      "मोफत आरोग्य तपासणी शिबिरे",
      "युवकांसाठी रोजगार मेळावे",
      "महिलांसाठी स्वावलंबन कार्यक्रम",
      "शैक्षणिक सुविधांमध्ये सुधारणा"
    ],
    endorsements: [
      { name: "नगर विकास संघ", logo: "🏛️"},
      { name: "युवा मंडळ", logo: "👥" },
      { name: "महिला सक्षमीकरण समिती", logo: "🌟" }
    ],
    gallery: [
      "https://images.unsplash.com/photo-1551135049-8a33b42738b4?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=500&h=500&fit=crop"
    ],
    contact: {
      phone: "९८७६५ ४३२१०",
      email: "rajesh.patil@example.com",
      address: "मुख्य कार्यालय, नगरपरिषद समोर, पुणे, महाराष्ट्र"
    }
  };

  const navItems = [
    { name: "मुख्यपृष्ठ", href: "#home" },
    { name: "माहिती", href: "#about" },
    { name: "वचने", href: "#promises" },
    { name: "गॅलरी", href: "#gallery" },
    { name: "संपर्क", href: "#contact" }
  ];

  const openModal = (image) => {
    setSelectedImage(image);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedImage(null);
    document.body.style.overflow = 'auto';
  };

  const handleShareSupport = () => {
    const message = encodeURIComponent(
      `मी श्री. राजेश पाटील यांना नगरपरिषद उमेदवार २०२५ साठी पाठिंबा देतो! 🗳\n\nविकास, समृद्धी आणि सर्वांगीण प्रगती.\n\nमतदान: सप्टेंबर १४ ते २१, २०२५.\n#नगरपरिषद२०२५`
    );
    window.open(`https://wa.me/?text=${message}`, '_blank');
  };

  const handleVotePledge = () => {
    alert("आपला मतदानाचा पाठिंबा दिल्याबद्दल धन्यवाद! आम्ही आपल्या पाठिंब्याची कदर करतो.");
  };

  const handleContactTeam = () => {
    window.location.href = `mailto:${candidate.contact.email}`;
  };

  const scrollToSection = (sectionId) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Gray Navbar */}
      <header className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-gray-900 shadow-2xl py-3' : 'bg-gray-800 py-6'
      } backdrop-blur-md bg-gray-900/95 border-b border-gray-700`}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo and Name */}
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                isScrolled ? 'bg-gradient-to-r from-orange-500 to-amber-500' : 'bg-gradient-to-r from-orange-500 to-amber-500'
              } shadow-lg overflow-hidden`}>
                <img 
                  src="/logo.jpeg" 
                  alt="Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className={`text-xl md:text-2xl font-bold transition-all duration-300 ${
                  isScrolled ? 'text-white' : 'text-white'
                } leading-tight`}>
                  राजेश पाटील
                </h1>
                <p className={`text-xs transition-all duration-300 ${
                  isScrolled ? 'text-gray-300' : 'text-gray-300'
                } hidden sm:block`}>
                  नगरपरिषद उमेदवार २०२५
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-5 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                    isScrolled 
                      ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  } border border-transparent hover:border-gray-600`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Voting Info & CTA Buttons */}
            <div className="flex items-center space-x-3">
              {/* Voting Badge */}
              <div className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 hidden md:flex items-center space-x-2 ${
                isScrolled ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg' : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg'
              }`}>
                <span className="text-lg">🗳</span>
                <span className="text-sm">सप्टेंबर १४-२१</span>
              </div>

              {/* Support Button */}
              <button 
                className={`px-5 py-3 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hidden sm:flex items-center space-x-2 ${
                  isScrolled 
                    ? 'bg-white text-gray-900 hover:bg-gray-100 shadow-lg' 
                    : 'bg-white text-gray-900 hover:bg-gray-100 shadow-lg'
                } border border-white`}
                onClick={handleVotePledge}
              >
                <span>👍</span>
                <span>पाठिंबा द्या</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button 
                className={`lg:hidden p-3 rounded-xl transition-all duration-300 menu-toggle ${
                  isScrolled ? 'text-white bg-gray-700' : 'text-white bg-gray-700'
                } hover:bg-gray-600`}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}></span>
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}></span>
                  <span className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`}></span>
                </div>
              </button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div className={`lg:hidden mobile-menu transition-all duration-500 overflow-hidden ${
            isMobileMenuOpen ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
          }`}>
            <div className="bg-gray-800 py-4 rounded-2xl shadow-2xl border border-gray-700 backdrop-blur-md">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(item.href)}
                  className={`w-full text-left px-6 py-4 font-semibold transition-all duration-300 border-b ${
                    'border-gray-700 text-gray-300 hover:text-white hover:bg-gray-700'
                  } ${index === navItems.length - 1 ? 'border-b-0' : ''}`}
                >
                  {item.name}
                </button>
              ))}
              
              {/* Mobile CTA Buttons */}
              <div className="px-6 py-4 space-y-3 border-t border-gray-700 pt-4">
                <button 
                  className="w-full bg-gradient-to-r from-orange-500 to-amber-500 text-white py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg"
                  onClick={handleVotePledge}
                >
                  <span>🗳</span>
                  <span>मतदानाचे आश्वासन</span>
                </button>
                <button 
                  className="w-full border-2 border-orange-500 text-orange-400 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 hover:bg-orange-500 hover:text-white"
                  onClick={handleShareSupport}
                >
                  <span>📢</span>
                  <span>शेअर करा</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Graphical Banner */}
      <section id="home" className="relative bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-yellow-400 to-transparent"></div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white bg-opacity-20 rounded-full animate-pulse"></div>
          <div className="absolute top-40 right-20 w-16 h-16 bg-white bg-opacity-20 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-white bg-opacity-20 rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 right-1/3 w-32 h-32 bg-white bg-opacity-10 rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center relative z-10">
          <div className="md:w-1/2 mb-8 md:mb-0 text-center md:text-left">
            <div className="bg-white p-8 rounded-3xl shadow-2xl transform hover:scale-105 transition duration-500 border-t-8 border-orange-500">
              <div className="mb-4">
                <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  नगरपरिषद उमेदवार २०२५
                </span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">{candidate.name}</span>
              </h2>
              <p className="text-gray-700 text-xl mb-6 italic border-l-4 border-orange-500 pl-4 bg-orange-50 py-3 rounded-r-lg font-medium">
                "{candidate.slogan}"
              </p>
              <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                <button 
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white px-8 py-4 rounded-full font-bold transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center gap-2"
                  onClick={handleVotePledge}
                >
                  <span>🗳</span>
                  मतदानाचे आश्वासन द्या
                </button>
                <button 
                  className="bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 px-8 py-4 rounded-full font-bold transition duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 flex items-center gap-2"
                  onClick={handleShareSupport}
                >
                  <span>📢</span>
                  पाठिंबा शेअर करा
                </button>
              </div>
            </div>
          </div>
          
          {/* Candidate Photo with Proper Landscape Design */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative">
              <div className="relative w-80 h-64 sm:w-96 sm:h-72 md:w-[32rem] md:h-80 rounded-3xl overflow-hidden border-8 border-white shadow-2xl transform hover:scale-105 transition duration-500 bg-gray-100">
                <img
                  src="/logo.jpeg"
                  alt={candidate.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-20"></div>
              </div>
              
           
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section id="about" className="py-16 bg-gradient-to-br from-orange-50 via-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            कारण <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">राजेश पाटील</span> यांच्यासोबत
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">आपल्या विश्वासार्ह आणि अनुभवी नेत्यासोबत</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {candidate.highlights.map((highlight, index) => (
              <div key={index} className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl shadow-xl text-center transform hover:scale-110 transition duration-300 group border-t-4 border-orange-500 hover:shadow-2xl">
                <div className="text-5xl mb-4 group-hover:scale-125 transition duration-300 filter drop-shadow-lg">
                  {highlight.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{highlight.title}</h3>
                <p className="text-gray-700 font-medium">{highlight.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content in Single Frame */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50 rounded-3xl shadow-2xl p-8 md:p-12 border-t-8 border-orange-500">
            
            {/* About Section */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">श्री. राजेश पाटील</span> यांची माहिती
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto font-medium bg-white p-6 rounded-xl shadow-md">
                {candidate.about}
              </p>
            </div>

            {/* Leadership Section */}
            <div className="mb-16">
              <h3 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent mb-8 text-center">नेतृत्व भूमिका आणि कार्य</h3>
              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {candidate.leadership.map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-white to-orange-50 p-6 rounded-xl shadow-lg flex items-start transform transition duration-300 hover:shadow-xl hover:scale-105 border-l-4 border-amber-500">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-4 rounded-full mr-4 flex-shrink-0 shadow-md">
                      <span className="text-white text-lg font-bold">{index + 1}</span>
                    </div>
                    <p className="text-gray-800 flex-1 font-medium text-lg leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Promises Section */}
            <div id="promises" className="mb-16">
              <h3 className="text-4xl font-bold text-center text-gray-900 mb-4">
                निवडणूक <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">वचने</span>
              </h3>
              <p className="text-center text-gray-600 mb-8 text-lg">आपल्या उज्ज्वल भविष्यासाठी आमची वचनबद्धता</p>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {candidate.promises.map((promise, index) => (
                  <div key={index} className="bg-gradient-to-br from-white to-orange-50 p-6 rounded-xl shadow-xl transform hover:scale-105 transition duration-300 border-l-4 border-orange-500 hover:shadow-2xl">
                    <div className="flex items-center mb-3">
                      <div className="bg-gradient-to-br from-orange-500 to-amber-500 p-3 rounded-full mr-3 shadow-md">
                        <span className="text-white text-lg font-bold">✓</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900">{promise}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Endorsements */}
            <div className="text-center">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">संस्थांचा <span className="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">पाठिंबा</span></h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                {candidate.endorsements.map((endorsement, index) => (
                  <div key={index} className="bg-gradient-to-br from-white to-orange-50 p-8 rounded-2xl shadow-xl transform hover:scale-110 transition duration-300 border-t-4 border-orange-500">
                    <div className="text-5xl mb-4 filter drop-shadow-lg">{endorsement.logo}</div>
                    <h4 className="text-lg font-bold text-gray-900">{endorsement.name}</h4>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-16 bg-orange-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            मोहिम <span className="text-orange-600">गॅलरी</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {candidate.gallery.map((img, index) => (
              <div
                key={index}
                className="relative rounded-2xl overflow-hidden shadow-lg transform hover:scale-105 transition duration-300 cursor-pointer group"
                onClick={() => openModal(img)}
              >
                <img
                  src={img}
                  alt={`मोहिम कार्यक्रम ${index + 1}`}
                  className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition duration-300 flex items-center justify-center">
                  <div className="bg-white bg-opacity-90 p-3 rounded-full transform scale-0 group-hover:scale-100 transition duration-300">
                    <span className="text-orange-600 text-xl">🔍</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Call to Action */}
      <section id="contact" className="py-16 bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 right-10 w-40 h-40 bg-white rounded-full"></div>
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-white rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 drop-shadow-lg">
            आपला <span className="text-amber-200">पाठिंबा</span> महत्त्वाचा
          </h2>
          <p className="text-white text-xl max-w-2xl mx-auto mb-8 drop-shadow-md font-medium">
            आपल्या एका मताने आपल्या नगराच्या भविष्याचा निर्णय घेऊन या.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12">
            <button 
              className="bg-white hover:bg-gray-100 text-orange-600 px-10 py-5 rounded-full font-bold transition duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 flex items-center gap-3 text-lg border-4 border-white"
              onClick={handleVotePledge}
            >
              <span className="text-2xl">🗳</span>
              मतदानाचे आश्वासन द्या
            </button>
            <button 
              className="bg-transparent border-4 border-white text-white hover:bg-white hover:text-orange-600 px-10 py-5 rounded-full font-bold transition duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 flex items-center gap-3 text-lg"
              onClick={handleShareSupport}
            >
              <span className="text-2xl">📢</span>
              पाठिंबा शेअर करा
            </button>
          </div>

          {/* Contact Info */}
          <div className="bg-white bg-opacity-20 backdrop-blur-sm p-8 rounded-3xl max-w-3xl mx-auto border-2 border-white border-opacity-30 shadow-2xl">
            <h3 className="text-3xl font-bold text-white mb-6 drop-shadow-md">संपर्क माहिती</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white bg-opacity-90 p-5 rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                <span className="text-3xl mb-2 block">📞</span>
                <p className="font-bold text-orange-600 mb-1">फोन</p>
                <p className="text-gray-800 font-medium">{candidate.contact.phone}</p>
              </div>
              <div className="bg-white bg-opacity-90 p-5 rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                <span className="text-3xl mb-2 block">📧</span>
                <p className="font-bold text-orange-600 mb-1">ईमेल</p>
                <p className="text-gray-800 font-medium text-sm">{candidate.contact.email}</p>
              </div>
              <div className="bg-white bg-opacity-90 p-5 rounded-xl shadow-lg transform hover:scale-105 transition duration-300">
                <span className="text-3xl mb-2 block">📍</span>
                <p className="font-bold text-orange-600 mb-1">पत्ता</p>
                <p className="text-gray-800 font-medium text-sm">{candidate.contact.address}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          <div className="max-w-4xl max-h-full">
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="w-full h-auto max-h-screen object-contain rounded-lg"
            />
          </div>
          <button
            className="absolute top-4 right-4 text-white text-3xl bg-orange-500 rounded-full w-12 h-12 flex items-center justify-center hover:bg-orange-600 transition duration-300"
            onClick={closeModal}
          >
            &times;
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold text-orange-400 mb-4">श्री. राजेश पाटील</h3>
          <p className="text-gray-400 text-lg mb-6">नगरपरिषद उमेदवार २०२५</p>
          
          <div className="border-t border-gray-700 pt-8 mt-8">
            <p className="text-gray-400 mb-2">🗳 मतदान कालावधी: सप्टेंबर १४ ते सप्टेंबर २१, २०२५</p>
            <p className="text-gray-400">© २०२५ नगरपरिषद मोहिम. सर्व हक्क राखीव.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ElectionCampaign;