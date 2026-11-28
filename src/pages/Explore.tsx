import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Map as MapIcon, Grid } from 'lucide-react';
import PageWrapper from '../components/layout/PageWrapper';
import Container from '../components/layout/Container';
import { useTribes, useSearchTribes, useVisitedTribes } from '../hooks/useTribes';
import ExploreMap from '../components/sections/ExploreMap';
import { Image } from '../components/ui/Image';

const categories = ['All', 'Ancient', 'Forest', 'Musical', 'Sacred', 'Warrior', 'Imperial'];

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  
  const { tribes: allTribes, loading: allLoading, error } = useTribes();
  const { tribes: searchResults } = useSearchTribes(searchQuery);
  const { visitedSlugs, milestones } = useVisitedTribes();

  // Decide which list to use
  let displayTribes = searchQuery.length >= 2 ? searchResults : allTribes;

  if (activeCategory !== 'All') {
    displayTribes = displayTribes.filter((tribe) => 
      tribe.tags.toLowerCase().includes(activeCategory.toLowerCase())
    );
  }

  // Personalization: Show recently visited tribes if no search is active
  const visitedTribes = visitedSlugs.length > 0 && !searchQuery 
    ? allTribes.filter(t => visitedSlugs.includes(t.slug))
    : [];

  if (allLoading) {
    return (
      <PageWrapper className="pt-32 pb-24 bg-bg-base flex items-center justify-center">
        <p className="text-text-secondary tracking-widest uppercase">Loading Cultures...</p>
      </PageWrapper>
    );
  }

  if (error) {
    return (
      <PageWrapper className="pt-32 pb-24 bg-bg-base flex items-center justify-center">
        <p className="text-red-500 tracking-widest uppercase">Error: {error}</p>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper className="pt-32 pb-24 bg-bg-base texture-grain-dark">
      <Container>
        {/* User Journey Tracker */}
        {!searchQuery && (
          <div className="mb-12 flex flex-col md:flex-row items-center gap-6 bg-accent/5 p-6 rounded-2xl border border-accent/20 backdrop-blur-sm">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center text-bg-base font-bold text-2xl shadow-[0_0_20px_rgba(var(--color-accent),0.4)]">
              {visitedSlugs.length}
            </div>
            <div>
              <p className="text-accent text-[10px] uppercase tracking-[0.2em] font-bold mb-1">Your Journey Path</p>
              <h4 className="text-xl font-bold text-text-highlight" style={{ fontFamily: 'var(--font-heading)' }}>{milestones}</h4>
              <p className="text-sm text-text-secondary">You have discovered {visitedSlugs.length} out of {allTribes.length} hidden cultures.</p>
            </div>
            {/* Visual journey path (simple) */}
            <div className="flex-1 hidden md:flex items-center gap-2">
               {allTribes.slice(0, 8).map((t, i) => (
                 <div key={i} className={`w-8 h-1 rounded-full ${visitedSlugs.includes(t.slug) ? 'bg-accent' : 'bg-white/10'}`}></div>
               ))}
            </div>
          </div>
        )}
        {/* Header & Search */}
        <div className="mb-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold text-text-highlight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Explore Cultures
            </motion.h1>

            {/* View Toggle */}
            <div className="flex gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 mt-6 md:mt-0 backdrop-blur-xl">
              <button 
                onClick={() => setViewMode('grid')}
                className={`px-6 py-3 rounded-xl flex items-center gap-3 transition-all duration-500 ${viewMode === 'grid' ? 'bg-accent text-bg-base shadow-[0_0_20px_rgba(var(--color-accent),0.4)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
              >
                <Grid size={20} /> <span className="text-xs uppercase tracking-[0.2em] font-black">Grid</span>
              </button>
              <button 
                onClick={() => setViewMode('map')}
                className={`px-6 py-3 rounded-xl flex items-center gap-3 transition-all duration-500 ${viewMode === 'map' ? 'bg-accent text-bg-base shadow-[0_0_20px_rgba(var(--color-accent),0.4)]' : 'text-text-secondary hover:text-white hover:bg-white/5'}`}
              >
                <MapIcon size={20} /> <span className="text-xs uppercase tracking-[0.2em] font-black">Map</span>
              </button>
            </div>
          </div>
          
          {viewMode === 'grid' && (
            <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" size={20} />
                <input 
                  type="text" 
                  placeholder="Search tribes, regions, history..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-bg-section/50 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-text-secondary focus:outline-none focus:border-accent/50 transition-colors"
                />
              </div>
              
              {/* Filter Chips */}
              <div className="flex gap-3 overflow-x-auto w-full md:w-auto pb-2 scrollbar-hide no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-6 py-2 rounded-full border transition-all duration-300 ${
                      activeCategory === cat 
                        ? 'border-accent bg-accent/20 text-accent-glow' 
                        : 'border-white/10 bg-transparent text-text-secondary hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {viewMode === 'map' ? (
           <ExploreMap tribes={displayTribes} />
        ) : (
          <>
            {/* Recently Visited */}
            {visitedTribes.length > 0 && !searchQuery && activeCategory === 'All' && (
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-text-highlight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>Continue Exploring</h3>
                <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
                  {visitedTribes.map(tribe => (
                    <Link to={`/tribe/${tribe.slug}`} key={`recent-${tribe.slug}`} className="group flex-shrink-0 w-72 flex items-center gap-4 bg-bg-section/50 p-4 rounded-lg border border-white/5 hover:border-accent/50 transition-colors">
                      <div className="w-16 h-16 rounded-full overflow-hidden border border-white/10 flex-shrink-0">
                        <Image src={tribe.hero_image ? tribe.hero_image.url_high : ''} alt={tribe.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-lg font-bold text-white truncate" style={{ fontFamily: 'var(--font-heading)' }}>{tribe.name}</h4>
                        <p className="text-xs text-accent uppercase tracking-widest truncate">{tribe.region}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Grid */}
            <motion.div 
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence>
                {displayTribes.map((tribe) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={tribe.slug}
                  >
                    <Link to={`/tribe/${tribe.slug}`} className="group block relative h-[500px] overflow-hidden rounded-sm bg-black border border-white/5 hover:border-accent/30 hover:shadow-[0_0_30px_rgba(var(--color-accent),0.2)] transition-all duration-500">
                      <div className="absolute inset-0 overflow-hidden">
                        <Image 
                          src={tribe.hero_image ? tribe.hero_image.url_high : ''} 
                          alt={tribe.name} 
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out opacity-70 group-hover:opacity-100"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent group-hover:from-black/95 transition-colors duration-500"></div>
                      
                      <div className="absolute top-6 left-6">
                        <span className="px-3 py-1 bg-black/50 backdrop-blur-md border border-white/10 text-xs uppercase tracking-widest text-text-secondary rounded-full group-hover:border-accent/50 group-hover:text-accent transition-colors">
                          Culture
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-8 transform group-hover:-translate-y-2 transition-transform duration-500">
                        <p className="text-accent text-xs tracking-[0.2em] uppercase mb-2">{tribe.region}</p>
                        <h3 className="text-4xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{tribe.name}</h3>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
              {displayTribes.length === 0 && (
                <div className="col-span-full text-center py-24 text-text-secondary">
                  No cultures found matching your criteria.
                </div>
              )}
            </motion.div>
          </>
        )}
      </Container>
    </PageWrapper>
  );
};

export default Explore;