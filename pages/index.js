import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { Github, Linkedin, Instagram, CircleUserRound, ExternalLink, Mail, MapPin, Code, Briefcase, User, Award } from 'lucide-react';

const BentoPortfolio = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showImage, setShowImage] = useState(true);


  const colors1 = {
    background: 'from-black via-gray-900 to-black',
    cardBg: 'from-zinc-900 via-black to-orange-400',
    cardBorder: 'border-gray-700',
    textPrimary: 'text-slate-100',
    textSecondary: 'text-slate-200',
    textTertiary: 'text-slate-300',
    accentBg: 'from-purple-900 via-black to-orange-400',
    accentBorder: 'border-pink-400/30 hover:border-pink-300',
    navBg: 'from-zinc-900/70 via-black to-orange-400/80',
    navBorder: 'border-gray-700',
    buttonBg: 'bg-purple-800',
    buttonHoverBg: 'hover:from-gray-600/50 hover:via-gray-500/50 hover:to-gray-600/50',
    buttonBorder: 'border-purple-600',
    iconColor: 'text-orange-400'
  };
  const colors2 = {
  // Backgrounds (subtle, layered)
  background: 'from-zinc-950 via-purple-950 to-indigo-950',
  cardBg: 'from-zinc-800/90 via-indigo-900/85 to-purple-900/80',
  accentBg: 'from-fuchsia-600 via-purple-700 to-indigo-600',

  // Borders (refined, glowy)
  cardBorder: 'border-pink-300/30 hover:border-pink-200',
  accentBorder: 'border-fuchsia-400/40 hover:border-fuchsia-300',
  navBorder: 'border-indigo-700/50',
  buttonBorder: 'border-pink-400/70 hover:border-pink-300',

  // Text (high contrast)
  textPrimary: 'text-zinc-50',
  textSecondary: 'text-pink-200',
  textTertiary: 'text-purple-300',

  // Navigation (glass effect)
  navBg: 'from-indigo-900/80 via-purple-900/85 to-zinc-900/90',

  // Buttons (vibrant)
  buttonBg: 'bg-gradient-to-r from-pink-500 to-fuchsia-600',
  buttonHoverBg: 'hover:from-pink-400 hover:to-fuchsia-500',

  // Icons (soft glow)
  iconColor: 'text-fuchsia-300 hover:text-pink-200 drop-shadow-[0_0_8px_rgba(236,72,153,0.5)]',

  // Special effects
  glow: 'shadow-lg shadow-fuchsia-400/25',
  cardGlow: 'hover:shadow-[0_0_20px_-4px_rgba(236,72,153,0.35)]',
  textGlow: 'drop-shadow-[0_2px_4px_rgba(236,72,153,0.25)]'
};

const colors3 = {
  background: 'from-zinc-950 via-rose-950 to-orange-950',
  cardBg: 'from-zinc-800/90 via-rose-900/85 to-orange-900/80',
  accentBg: 'from-orange-500 via-rose-600 to-red-600',

  cardBorder: 'border-orange-300/30 hover:border-orange-200',
  accentBorder: 'border-rose-400/40 hover:border-rose-300',
  navBorder: 'border-orange-600/50',
  buttonBorder: 'border-rose-400/70 hover:border-orange-300',

  textPrimary: 'text-zinc-50',
  textSecondary: 'text-orange-200',
  textTertiary: 'text-rose-300',

  navBg: 'from-rose-900/80 via-orange-900/85 to-zinc-900/90',

  buttonBg: 'bg-gradient-to-r from-orange-500 to-rose-600',
  buttonHoverBg: 'hover:from-orange-400 hover:to-rose-500',

  iconColor: 'text-orange-300 hover:text-rose-200 drop-shadow-[0_0_8px_rgba(251,146,60,0.5)]',

  glow: 'shadow-lg shadow-orange-400/25',
  cardGlow: 'hover:shadow-[0_0_20px_-4px_rgba(251,146,60,0.35)]',
  textGlow: 'drop-shadow-[0_2px_4px_rgba(251,146,60,0.25)]'
};


const colors = {
  background: 'from-stone-900 via-green-950 to-emerald-950',
  cardBg: 'from-stone-800/90 via-green-900/85 to-emerald-900/80',
  accentBg: 'from-lime-500 via-emerald-600 to-green-700',

  cardBorder: 'border-lime-300/30 hover:border-lime-200',
  accentBorder: 'border-emerald-400/40 hover:border-emerald-300',
  navBorder: 'border-green-600/50',
  buttonBorder: 'border-lime-400/70 hover:border-emerald-300',

  textPrimary: 'text-lime-50',
  textSecondary: 'text-lime-200',
  textTertiary: 'text-green-300',

  navBg: 'from-green-900/80 via-emerald-900/85 to-stone-900/90',

  buttonBg: 'bg-gradient-to-r from-lime-500 to-emerald-600',
  buttonHoverBg: 'hover:from-lime-400 hover:to-emerald-500',

  iconColor: 'text-lime-300 hover:text-emerald-200 drop-shadow-[0_0_8px_rgba(132,204,22,0.5)]',

  glow: 'shadow-lg shadow-lime-400/25',
  cardGlow: 'hover:shadow-[0_0_20px_-4px_rgba(132,204,22,0.35)]',
  textGlow: 'drop-shadow-[0_2px_4px_rgba(132,204,22,0.25)]'
};
const colors4 = {
  background: 'from-rose-100 via-pink-100 to-indigo-100',
  cardBg: 'from-white/80 via-pink-200/70 to-indigo-200/60',
  accentBg: 'from-pink-300 via-rose-400 to-violet-300',

  cardBorder: 'border-pink-200/50 hover:border-pink-300',
  accentBorder: 'border-violet-300/40 hover:border-violet-400',
  navBorder: 'border-pink-300/50',
  buttonBorder: 'border-pink-400/70 hover:border-violet-300',

  textPrimary: 'text-pink-900',
  textSecondary: 'text-violet-700',
  textTertiary: 'text-rose-600',

  navBg: 'from-pink-200/60 via-violet-200/60 to-rose-100/70',

  buttonBg: 'bg-gradient-to-r from-pink-300 to-violet-300',
  buttonHoverBg: 'hover:from-pink-200 hover:to-violet-200',

  iconColor: 'text-pink-500 hover:text-violet-400 drop-shadow-[0_0_6px_rgba(216,180,254,0.3)]',

  glow: 'shadow-lg shadow-pink-300/30',
  cardGlow: 'hover:shadow-[0_0_20px_-4px_rgba(244,114,182,0.3)]',
  textGlow: 'drop-shadow-[0_2px_4px_rgba(216,180,254,0.2)]'
};


const colors5 = {
  background: 'from-neutral-900 via-zinc-950 to-black',
  cardBg: 'from-zinc-800/95 via-neutral-900/90 to-black/90',
  accentBg: 'from-orange-600 via-yellow-600 to-orange-500',

  cardBorder: 'border-neutral-500/30 hover:border-neutral-400',
  accentBorder: 'border-orange-400/40 hover:border-orange-300',
  navBorder: 'border-neutral-600/50',
  buttonBorder: 'border-orange-500/70 hover:border-yellow-400',

  textPrimary: 'text-white',
  textSecondary: 'text-orange-300',
  textTertiary: 'text-zinc-400',

  navBg: 'from-black/80 via-neutral-900/85 to-zinc-900/90',

  buttonBg: 'bg-gradient-to-r from-orange-500 to-yellow-500',
  buttonHoverBg: 'hover:from-orange-400 hover:to-yellow-400',

  iconColor: 'text-orange-400 hover:text-yellow-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]',

  glow: 'shadow-lg shadow-orange-400/25',
  cardGlow: 'hover:shadow-[0_0_15px_-3px_rgba(251,191,36,0.3)]',
  textGlow: 'drop-shadow-[0_2px_4px_rgba(251,191,36,0.2)]'
};


  useEffect(() => {
    // Show image for 2 seconds, then start the layout animation
    const timer = setTimeout(() => {
      setShowImage(false);
      setTimeout(() => {
        setIsLoaded(true);
      }, 100);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.5
      }
    }
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
      y: 50,
      rotateX: -15
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      rotateX: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
        duration: 0.8
      }
    }
  };

  const hoverVariants = {
    hover: {
      scale: 1.02,
      y: -5,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 25
      }
    }
  };

  return (
    <div className={`min-h-screen lg:h-screen bg-gradient-to-br ${colors.background} p-2 sm:p-4`}>
      {/* Navigation */}
      {!showImage && (
        <motion.nav
          className={`mb-4 sm:mb-6 bg-gradient-to-r ${colors.navBg}  border backdrop-blur-sm rounded-2xl sm:rounded-3xl p-3 sm:p-4 ${colors.textPrimary} ${colors.navBorder}`}
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex justify-between items-center max-w-7xl mx-auto">
            <h1 className={`text-lg sm:text-xl md:text-2xl font-bold ${colors.textPrimary}`}>SARWAR</h1>
            <div className="flex gap-3 sm:gap-6 text-xs sm:text-sm font-medium">
              <motion.a
                href="#"
                className={`hover:text-gray-300 transition-colors ${colors.textSecondary}`}
                whileHover={{ scale: 1.05 }}
              >
                ABOUT
              </motion.a>
              <motion.a
                href="#"
                className={`hover:text-gray-300 transition-colors ${colors.textSecondary}`}
                whileHover={{ scale: 1.05 }}
              >
                WORK
              </motion.a>
              <motion.a
                href="#"
                className={`hover:text-gray-300 transition-colors ${colors.textSecondary}`}
                whileHover={{ scale: 1.05 }}
              >
                CONTACT
              </motion.a>
            </div>
          </div>
        </motion.nav>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {/* Show only image initially */}
        {showImage && (
          <motion.div
            className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br ${colors.background}`}
            initial={{ opacity: 1 }}
            animate={{ opacity: showImage ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className={`w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br ${colors.cardBg} ${colors.accentBg}p-4 sm:p-6 flex items-center justify-center relative overflow-hidden ${colors.cardBorder}`}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: "spring", stiffness: 100 }}
            >
              <div className={`w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-gray-800/20 backdrop-blur-sm ${colors.cardBorder} flex items-center justify-center`}>
                <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-gradient-to-br from-gray-700/30 to-gray-800/20 flex items-center justify-center">
                  <img
                    src="/images/sarwar.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-400/5 to-transparent"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </motion.div>
        )}

        {/* Main Grid Layout */}
        {!showImage && (
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 lg:h-[calc(100vh-120px)]"
            variants={containerVariants}
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            {/* Bio Section - First to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-6  lg:row-span-6 bg-gradient-to-br ${colors.accentBg} ${colors.accentBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${colors.textSecondary} relative overflow-hidden min-h-[300px] sm:min-h-[350px] lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
            >
              <motion.div variants={hoverVariants} className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <CircleUserRound className={`w-5 h-5 sm:w-6 sm:h-6  ${colors.iconColor}`} />
                  <h3 className={`text-xl sm:text-2xl font-bold ${colors.textPrimary}`}>About Me</h3>
                </div>
                <div className="flex-1">
                  <h2 className={`text-2xl sm:text-3xl font-bold mb-4 ${colors.textPrimary}`}>Full Stack Developer </h2>
                  <p className={`text-base sm:text-lg leading-relaxed mb-6 ${colors.textSecondary}`}>
                    Hey, I'm Sarwar Alam, a full stack developer from India with a strong focus on web application development. Passionate about creating solutions that make an impact.
                  </p>
                 
                </div>
              </motion.div>
            </motion.div>

            {/* Profile Image - Second to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-2 lg:row-span-6 bg-gradient-to-br ${colors.cardBg} ${colors.cardBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 flex items-center justify-center relative overflow-hidden min-h-[200px] sm:min-h-[250px] lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 0.5 }}
            >
              <div className={`w-full h-full rounded-full bg-gray-700/20 backdrop-blur-sm ${colors.cardBorder} flex items-center justify-center`}>
                <div className="w-3/4 h-3/4 rounded-full bg-gradient-to-br from-gray-600/30 to-gray-700/20 flex items-center justify-center overflow-hidden">
                  <img
                    src="/images/sarwar.jpg"
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-transparent via-gray-400/5 to-transparent"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>

            {/* Projects Section - Third to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-4 lg:row-span-8 bg-gradient-to-br ${colors.cardBg} ${colors.cardBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${colors.textPrimary} min-h-[400px] sm:min-h-[450px] lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 1.0 }}
            >
              <motion.div variants={hoverVariants} className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-6">
                  <Briefcase className={`w-5 h-5 sm:w-6 sm:h-6  ${colors.iconColor}`} />
                  <h3 className={`text-xl sm:text-2xl font-bold ${colors.textPrimary}`}>Projects</h3>
                </div>
                <div className="flex-1 space-y-4">
                  <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 sm:p-6 ${colors.cardBorder}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className={`font-bold text-xl sm:text-2xl ${colors.textPrimary}`}>Nikah Corner</h4>
                        <p className={`text-base sm:text-lg ${colors.textSecondary}`}>Matrimony Website</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 ${colors.cardBorder}`}>
                      <h4 className={`font-bold text-base sm:text-lg mb-2 ${colors.textPrimary}`}>Coursemela</h4>
                      <p className={`text-sm ${colors.textTertiary}`}>Course listing Website</p>
                    </div>
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-4 ${colors.cardBorder}`}>
                      <h4 className={`font-bold text-base sm:text-lg mb-2 ${colors.textPrimary}`}>Exotica Interior</h4>
                      <p className={`text-sm ${colors.textTertiary}`}>Interior Designing Site</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Skills & Technologies - Fourth to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-4 lg:row-span-6 bg-gradient-to-br ${colors.cardBg} ${colors.cardBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${colors.textPrimary} min-h-[280px] sm:min-h-[320px] lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 1.5 }}
            >
              <motion.div variants={hoverVariants} className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Award className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.iconColor}`} />
                  <h3 className={`text-lg sm:text-xl font-bold ${colors.textPrimary}`}>Skills & Technologies</h3>
                </div>
                <div className="flex-1">
                  <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>Python</div>
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>Next.js</div>
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>Django</div>
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>Tailwind</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>Data Structures</div>
                    <div className={`bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-full px-3 py-2 text-center text-sm sm:text-base ${colors.textSecondary} ${colors.cardBorder}`}>SQL</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Me - Fifth to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-4 lg:row-span-6 bg-gradient-to-br ${colors.cardBg} ${colors.cardBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${colors.textPrimary} min-h-[250px] sm:min-h-[280px] lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 2.0 }}
            >
              <motion.div variants={hoverVariants} className="h-full flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <Mail className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.iconColor}`} />
                  <h3 className={`text-lg sm:text-xl font-bold ${colors.textPrimary}`}>Contact me</h3>
                </div>
                <div className="flex-1 flex flex-col justify-center">
                  <p className={`text-base sm:text-lg mb-6 ${colors.textSecondary}`}>
                    Let's collaborate on something amazing! Drop me a message and let's create the future together.
                  </p>
                  <motion.button
                    className={`bg-gradient-to-r ${colors.buttonBg} ${colors.buttonHoverBg} border backdrop-blur-sm rounded-full px-6 py-3 font-semibold transition-colors text-sm sm:text-base ${colors.textSecondary} ${colors.buttonBorder}`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get in touch
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>

            {/* Social Links - Sixth to appear */}
            <motion.div
              className={`sm:col-span-2 lg:col-span-4 lg:row-span-4 bg-gradient-to-br ${colors.cardBg} ${colors.cardBorder} border rounded-2xl sm:rounded-3xl p-4 sm:p-6 ${colors.textPrimary} lg:min-h-0 backdrop-blur-sm`}
              variants={itemVariants}
              whileHover="hover"
              transition={{ delay: 2.5 }}
            >
              <motion.div variants={hoverVariants} className="h-full flex flex-col">
                <h3 className={`text-lg sm:text-xl font-bold mb-6 ${colors.textPrimary}`}>Connect with me</h3>
                <div className="flex-1 flex flex-row justify-center space-x-4">
                  <motion.a
                    href="#"
                    className={`flex items-center gap-4 bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:from-gray-600/40 hover:via-gray-500/40 hover:to-gray-600/40 transition-colors ${colors.cardBorder}`}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <span><Github className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.textSecondary}`} /></span>
                  </motion.a>
                  <motion.a
                    href="#"
                    className={`flex items-center gap-4 bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:from-gray-600/40 hover:via-gray-500/40 hover:to-gray-600/40 transition-colors ${colors.cardBorder}`}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <span><Linkedin className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.textSecondary}`} /></span>
                  </motion.a>
                  <motion.a
                    href="#"
                    className={`flex items-center gap-4 bg-gradient-to-r from-gray-700/30 via-gray-600/30 to-gray-700/30 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 hover:from-gray-600/40 hover:via-gray-500/40 hover:to-gray-600/40 transition-colors ${colors.cardBorder}`}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <span><Instagram className={`w-5 h-5 sm:w-6 sm:h-6 ${colors.textSecondary}`} /></span>
                  </motion.a>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BentoPortfolio;