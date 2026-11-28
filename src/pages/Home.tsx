import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import Container from '../components/layout/Container';
import { useTribes, usePageContent } from '../hooks/useTribes';
import { useExperience } from '../context/ExperienceContext';
import { Presentation } from 'lucide-react';
import { Image } from '../components/ui/Image';
import ReactMarkdown from 'react-markdown';

const Home = () => {
  const { tribes, loading: tribesLoading } = useTribes();
  const { content, metadata, loading: pageLoading } = usePageContent('home');
  const { setPresentationMode } = useExperience();
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
  };

  const featuredTribes = tribesLoading ? [] : tribes.slice(0, 3);

  if (pageLoading) return <PageWrapper className="flex items-center justify-center"><div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></PageWrapper>;

  return (
    <PageWrapper>
      {/* Cinematic Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={metadata?.hero_image || "https://images.unsplash.com/photo-1590483734724-383b85ad92be?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"}
            alt="India Tribes"
            className="w-full h-full object-cover absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-bg-base"></div>
          <div className="absolute inset-0 texture-grain-dark opacity-40"></div>
        </div>

        <Container className="relative z-10 text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            <motion.p variants={itemVariants} className="uppercase tracking-[0.3em] text-accent mb-6 font-black text-xs">
              {metadata?.subtitle || "Discover the Unseen"}
            </motion.p>
            <motion.h1 
              variants={itemVariants} 
              className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 text-white drop-shadow-2xl tracking-tighter leading-none"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {metadata?.title?.toUpperCase()}
            </motion.h1>
            
            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-8 mt-12">
              <Link 
                to="/explore"
                className="inline-block px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-xs hover:bg-accent hover:text-white transition-all duration-500 shadow-2xl"
              >
                Begin Exploration
              </Link>
              <button 
                onClick={() => { setPresentationMode(true); navigate('/tribe/dogra'); }}
                className="inline-block px-12 py-5 border-2 border-white/20 backdrop-blur-xl text-white font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all duration-500 flex items-center gap-4"
              >
                <Presentation size={18} />
                Cinematic Demo
              </button>
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Markdown Content Injection Section */}
      <section className="py-40 bg-bg-base relative texture-grain-dark">
         <Container>
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="prose prose-invert prose-2xl max-w-4xl mx-auto text-center"
            >
               <ReactMarkdown>{content}</ReactMarkdown>
            </motion.div>
         </Container>
      </section>

      {/* Featured Tribes Section */}
...
      <section className="py-32 bg-bg-base relative texture-grain-dark">
        <Container>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text-highlight" style={{ fontFamily: 'var(--font-heading)' }}>
                Featured Cultures
              </h2>
              <p className="text-text-secondary max-w-lg">
                Glimpse into the distinct environments of our featured tribes. Each world holds its own rhythm, history, and aesthetic.
              </p>
            </div>
            <Link to="/explore" className="text-accent hover:text-accent-glow flex items-center gap-2 group transition-colors">
              <span className="uppercase tracking-widest text-sm">View All</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {tribesLoading ? (
               <div className="col-span-full text-center py-24 text-text-secondary tracking-widest uppercase">
                  <div className="w-12 h-12 border-2 border-accent/20 border-t-accent rounded-full animate-spin mx-auto mb-4"></div>
                  Synchronizing...
               </div>
            ) : (
              featuredTribes.map((tribe, i) => (
                <motion.div
                  key={tribe.slug}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: i * 0.2 }}
                  className="relative group h-[600px]"
                >
                  <Link to={`/tribe/${tribe.slug}`} className="block h-full w-full relative overflow-hidden rounded-sm bg-black border border-white/5 hover:border-accent/50 transition-all duration-700 shadow-2xl">
                    <div className="absolute inset-0 overflow-hidden">
                      <Image 
                        src={tribe.hero_image ? tribe.hero_image.url_high : ''} 
                        alt={tribe.name} 
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 ease-out opacity-60 group-hover:opacity-100"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-700">
                      <p className="text-accent text-xs tracking-[0.3em] uppercase mb-3 font-bold opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100">{tribe.region}</p>
                      <h3 className="text-4xl font-black text-white mb-4 tracking-tighter" style={{ fontFamily: 'var(--font-heading)' }}>{tribe.name.toUpperCase()}</h3>
                      <div className="h-[2px] w-0 bg-accent group-hover:w-full transition-all duration-1000 ease-out"></div>
                    </div>
                  </Link>
                </motion.div>
              ))
            )}
          </div>
        </Container>
      </section>

      {/* About Preview Section (Asymmetrical Layout) */}
      <section className="py-32 bg-bg-section border-t border-white/5">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="absolute -inset-4 border border-accent/20 translate-x-4 translate-y-4 -z-10 hidden md:block"></div>
                <Image 
                  src="https://images.unsplash.com/photo-1601614213961-c8c3682de963?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Cultural Heritage" 
                  className="w-full h-full object-cover aspect-square"
                />
              </motion.div>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-5xl font-bold mb-8 text-text-highlight leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  Preserving The <br/><span className="text-accent italic">Untold Stories</span>
                </h2>
                <p className="text-lg text-text-secondary mb-6 leading-relaxed break-words max-w-prose">
                  Beyond the sprawling cities and modern landscapes lies an older India. A land of diverse rituals, intricate art forms, and deep connections to the earth.
                </p>
                <p className="text-lg text-text-secondary mb-10 leading-relaxed break-words max-w-prose">
                  This project aims to visually document and interactively present the unique heritage of six distinct indigenous communities, honoring their architecture, textiles, and traditions.
                </p>
                <Link to="/about" className="inline-block border-b border-text-primary pb-1 hover:text-accent hover:border-accent transition-colors">
                  Read The Vision
                </Link>
              </motion.div>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
};

export default Home;
