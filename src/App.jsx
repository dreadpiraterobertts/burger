import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

function App() {
  const [darkMode, setDarkMode] = useState(true);

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Apply dark mode class to body
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Your burger images - replace these with your actual image URLs
  const burgerImages = {
    classic: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop",
    double: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w-600&auto=format&fit=crop",
    veggie: "https://images.unsplash.com/photo-1593246049226-ded77bf90326?w=600&auto=format&fit=crop",
    logo: "/logo.jpg",
    hero: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=1920&auto=format&fit=crop",
    about: "https://images.unsplash.com/photo-1553979459-d2229ba7433e?w=600&auto=format&fit=crop",
    storefront: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop"
  };

  const branches = [
    {
      id: 1,
      name: "BOLE BRANCH",
      address: "Gazebo roundabout on the way to AU, next to Mulmul Bakery",
      phone: "0912100210",
      hours: "9:00 AM - 11:00 PM",
      coordinates: "9.0054, 38.7578"
    },
    {
      id: 2,
      name: "BULBULA BRANCH",
      address: "Mariam Mazoriya, Next to Aygoda School",
      phone: "0998636465",
      hours: "10:00 AM - 10:00 PM",
      coordinates: "8.9900, 38.8000"
    }
  ];

  const posts = [
    {
      id: 1,
      title: "Student Special: 20% Off",
      date: "Feb 10, 2026",
      content: "Show your student ID and get 20% off all burgers! Valid Monday-Friday, 11am-3pm.",
      image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w-600&auto=format&fit=crop"
    },
    {
      id: 2,
      title: "New Double Cheeseburger",
      date: "Feb 5, 2026",
      content: "Our new double cheeseburger with extra pickles is now available! Made with premium beef and our secret sauce.",
      image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w-600&auto=format&fit=crop"
    },
    {
      id: 3,
      title: "Weekend Family Deal",
      date: "Feb 15, 2026",
      content: "Buy 2 burgers, get 1 free! Perfect for family meals. Available every Saturday and Sunday.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w-600&auto=format&fit=crop"
    }
  ];

  const menuItems = [
    {
      name: "Classic Pickle Burger",
      desc: "Beef patty, cheddar cheese, lettuce, tomato, and our signature pickle sauce",
      price: "ETB 180",
      calories: "650 cal",
      image: burgerImages.classic,
      popular: true
    },
    {
      name: "Double Cheeseburger",
      desc: "Two beef patties, double cheddar, crispy onions, and extra pickles",
      price: "ETB 240",
      calories: "850 cal",
      image: burgerImages.double,
      popular: true
    },
    {
      name: "Veggie Delight",
      desc: "Grilled mushroom patty, avocado, spinach, and special vegan sauce",
      price: "ETB 160",
      calories: "450 cal",
      image: burgerImages.veggie,
      popular: false
    },
    {
      name: "Spicy Jalapeño Burger",
      desc: "Beef patty, pepper jack cheese, jalapeños, and spicy mayo",
      price: "ETB 190",
      calories: "700 cal",
      image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w-600&auto=format&fit=crop",
      popular: true
    },
    {
      name: "Bacon Overload",
      desc: "Beef patty with crispy bacon, BBQ sauce, and onion rings",
      price: "ETB 220",
      calories: "950 cal",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w-600&auto=format&fit=crop",
      popular: false
    },
    {
      name: "Truffle Mushroom Burger",
      desc: "Wagyu beef, truffle aioli, sautéed mushrooms, and Swiss cheese",
      price: "ETB 280",
      calories: "720 cal",
      image: "https://images.unsplash.com/photo-1530554764233-e79e16c91d08?w-600&auto=format&fit=crop",
      popular: true
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen transition-colors duration-300">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
        
        * {
          font-family: 'Montserrat', 'Poppins', sans-serif;
        }
        
        .hero-gradient {
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0.5) 100%), 
                      url(${burgerImages.hero}) center/cover;
        }
        
        .dark .hero-gradient {
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.6) 100%), 
                      url(${burgerImages.hero}) center/cover;
        }
        
        .burger-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: linear-gradient(145deg, #ffffff, #f0f0f0);
        }
        
        .dark .burger-card {
          background: linear-gradient(145deg, #2d3748, #1a202c);
        }
        
        .burger-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .branch-card {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .branch-card:hover {
          transform: translateY(-8px);
        }
        
        .nav-blur {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.9);
        }
        
        .dark .nav-blur {
          background: rgba(26, 32, 44, 0.9);
        }
        
        .floating {
          animation: floating 3s ease-in-out infinite;
        }
        
        @keyframes floating {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .glow {
          box-shadow: 0 0 20px rgba(72, 187, 120, 0.3);
        }
        
        .dark .glow {
          box-shadow: 0 0 30px rgba(72, 187, 120, 0.5);
        }
        
        .pulse {
          animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0.7); }
          70% { box-shadow: 0 0 0 10px rgba(72, 187, 120, 0); }
          100% { box-shadow: 0 0 0 0 rgba(72, 187, 120, 0); }
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed w-full nav-blur shadow-lg z-50">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src={burgerImages.logo} 
              alt="Pickles Burger Logo" 
              className="w-12 h-12 rounded-full object-cover mr-3 border-2 border-green-500"
            />
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
              Pickles Burger
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 font-medium transition-colors">Home</a>
            <a href="#menu" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 font-medium transition-colors">Menu</a>
            <a href="#branches" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 font-medium transition-colors">Locations</a>
            <a href="#posts" className="text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400 font-medium transition-colors">Specials</a>
            
            {/* Dark Mode Toggle */}
            <button 
              onClick={toggleDarkMode}
              className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? (
                <span className="text-xl">☀️</span>
              ) : (
                <span className="text-xl">🌙</span>
              )}
            </button>
            
            <button className="bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold py-2 px-6 rounded-full hover:from-green-700 hover:to-emerald-600 transition-all transform hover:scale-105">
              Order Now
            </button>
          </div>
          
          <div className="md:hidden flex items-center space-x-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-gray-200 dark:bg-gray-700"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button className="text-gray-700 dark:text-gray-300">
              <span className="text-2xl">☰</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-gradient min-h-screen flex items-center pt-16">
        <div className="container mx-auto px-4 text-center mt-10 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto"
          >
             
            
            <h1 className="text-5xl md:text-7xl font-bold mt-10 mb-6 leading-tight">
              Crafted with <span className="text-green-400">Freshness</span>,<br />
              Served with <span className="text-green-400">Passion</span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
              Experience the perfect blend of juicy patties, crispy pickles, and our signature sauce
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#menu" className="bg-green-500 text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-green-600 transition-all transform hover:scale-105 shadow-lg glow">
                🍔 View Menu
              </a>
              <a href="#branches" className="bg-transparent border-2 border-white text-white font-bold py-4 px-10 rounded-full text-lg hover:bg-white/20 transition-all transform hover:scale-105">
                📍 Find Locations
              </a>
            </div>
            
            <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
              {[
                { label: "Fresh Ingredients", icon: "🥬" },
                { label: "24/7 Delivery", icon: "🚚" },
                { label: "Family Friendly", icon: "👨‍👩‍👧‍👦" },
                { label: "Award Winning", icon: "🏆" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <div className="text-sm opacity-90">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block text-green-600 dark:text-green-400 font-bold mb-2"
            >
              🍔 OUR MENU
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-bold mb-4"
            >
              Signature <span className="text-green-600 dark:text-green-400">Burgers</span>
            </motion.h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Handcrafted burgers made with premium ingredients and our secret pickle sauce
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="burger-card rounded-2xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                  {item.popular && (
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                      🔥 Popular
                    </div>
                  )}
                  <div className="absolute bottom-4 right-4 bg-gray-900/70 text-white px-3 py-1 rounded-full text-sm">
                    {item.calories}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-4 py-1 rounded-full font-bold text-lg">
                      {item.price}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-6">{item.desc}</p>
                  
                  <div className="flex items-center justify-between">
                    <button className="flex-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-xl font-medium hover:from-green-700 hover:to-emerald-600 transition-all transform hover:scale-105 mr-3">
                      Add to Order
                    </button>
                    <button className="w-12 h-12 flex items-center justify-center border-2 border-green-600 text-green-600 dark:text-green-400 rounded-xl hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors">
                      ❤️
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mt-16"
          >
            <a 
              href="#" 
              className="inline-flex items-center text-green-600 dark:text-green-400 font-bold text-lg hover:text-green-700 dark:hover:text-green-300"
            >
              View Full Menu <span className="ml-2 text-2xl">→</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="branches" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block text-green-600 dark:text-green-400 font-bold mb-2"
            >
              📍 OUR LOCATIONS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-4"
            >
              Find Us Near You
            </motion.h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {branches.map((branch, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="branch-card bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-3xl p-8 border border-gray-200 dark:border-gray-700 shadow-xl"
              >
                <div className="flex items-start mb-6">
                  <div className="bg-gradient-to-r from-green-500 to-emerald-400 p-4 rounded-2xl mr-6">
                    <span className="text-2xl">📍</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-green-700 dark:text-green-400 mb-2">{branch.name}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{branch.address}</p>
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl mr-4">
                      <span className="text-green-600 dark:text-green-400 text-xl">📞</span>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Phone</p>
                      <a 
                        href={`tel:${branch.phone}`} 
                        className="text-lg font-semibold hover:text-green-600 dark:hover:text-green-400 transition-colors"
                      >
                        {branch.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl mr-4">
                      <span className="text-green-600 dark:text-green-400 text-xl">⏰</span>
                    </div>
                    <div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">Hours</p>
                      <p className="text-lg font-semibold">{branch.hours}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <a 
                    href={`https://maps.google.com/?q=${branch.coordinates}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white py-3 rounded-xl font-medium hover:from-green-700 hover:to-emerald-600 transition-all text-center transform hover:scale-105"
                  >
                    Get Directions
                  </a>
                  <a 
                    href={`tel:${branch.phone}`}
                    className="flex-1 border-2 border-green-600 text-green-600 dark:text-green-400 py-3 rounded-xl font-medium hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors text-center"
                  >
                    Call Now
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specials Section */}
      <section id="posts" className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-block text-green-600 dark:text-green-400 font-bold mb-2"
            >
              🎉 SPECIAL OFFERS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-4"
            >
              Latest Deals & Events
            </motion.h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                    Limited Time
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 px-4 py-1 rounded-full text-sm font-medium">
                      {post.date}
                    </span>
                    <span className="text-2xl">🔥</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-4">{post.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">{post.content}</p>
                  
                  <div className="flex items-center justify-between">
                    <a 
                      href="#" 
                      className="text-green-600 dark:text-green-400 font-bold hover:text-green-700 dark:hover:text-green-300 flex items-center"
                    >
                      Learn More <span className="ml-2 text-xl">→</span>
                    </a>
                    <button className="bg-gradient-to-r from-green-500 to-emerald-400 text-white px-6 py-2 rounded-full text-sm font-bold hover:from-green-600 hover:to-emerald-500 transition-all">
                      Claim Offer
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-32 -translate-y-32"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-48 translate-y-48"></div>
        </div>
        
       
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white pt-16 pb-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center mb-6">
                <img 
                  src={burgerImages.logo} 
                  alt="Pickles Burger Logo" 
                  className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-green-500"
                />
                <div>
                  <span className="text-3xl font-bold">Pickles Burger</span>
                  <p className="text-gray-400">Since 2020</p>
                </div>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Crafted with fresh ingredients and served with passion. Join us for the ultimate burger experience in Addis Ababa.
              </p>
              <div className="flex space-x-4">
                {['f', 'in', 'ig', '🐦'].map((icon, index) => (
                  <a 
                    key={index}
                    href="#" 
                    className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-xl hover:bg-green-600 transition-colors"
                  >
                    {icon}
                  </a>
                ))}
              </div>
            </div>
            
            {[
              {
                title: "Quick Links",
                links: ["Home", "Menu", "Locations", "Specials", "About Us"]
              },
              {
                title: "Support",
                links: ["Contact Us", "FAQ", "Privacy Policy", "Terms of Service", "Careers"]
              },
              {
                title: "Contact",
                links: ["0912 100 210", "info@picklesburger.com", "Addis Ababa, Ethiopia"]
              }
            ].map((column, index) => (
              <div key={index}>
                <h3 className="text-xl font-bold mb-6">{column.title}</h3>
                <ul className="space-y-3">
                  {column.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a 
                        href="#" 
                        className="text-gray-400 hover:text-green-400 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-center md:text-left mb-4 md:mb-0">
              © {new Date().getFullYear()} Pickles Burger. All rights reserved.
            </p>
            
            <div className="flex items-center space-x-6">
              <div className="flex items-center">
                <span className="mr-2">🇪🇹</span>
                <span>Made in Ethiopia</span>
              </div>
              
              <button 
                onClick={toggleDarkMode}
                className="flex items-center text-gray-400 hover:text-white transition-colors"
              >
                {darkMode ? (
                  <>
                    <span className="mr-2">☀️</span>
                    Light Mode
                  </>
                ) : (
                  <>
                    <span className="mr-2">🌙</span>
                    Dark Mode
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;