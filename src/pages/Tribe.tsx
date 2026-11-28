import { useEffect, useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTheme } from '../context/ThemeContext';
import { baseTheme } from '../themes/baseTheme';
import { useExperience } from '../context/ExperienceContext';
import PageWrapper from '../components/layout/PageWrapper';
import Container from '../components/layout/Container';
import MapSync from '../components/sections/MapSync';
import FamilyTree from '../components/sections/FamilyTree';
import { useTribeContent, useVisitedTribes, useTribeFull } from '../hooks/useTribes';
import { Image } from '../components/ui/Image';

const Tribe = () => {
  const { tribeName } = useParams<{ tribeName: string }>();
  const navigate = useNavigate();
  const { setTheme } = useTheme();
  const { 
    setTotalSteps, setCurrentStep, presentationMode, currentStep, subStep
  } = useExperience();
  
  const { content, metadata, loading, error } = useTribeContent(tribeName);
  const { tribe: legacyData } = useTribeFull(tribeName); // Keep for compatibility with existing components
  const { markVisited } = useVisitedTribes();
  const [activeEventId, setActiveEventId] = useState<string>('');
  
  const sections = useMemo(() => [
    { id: 'hero', name: 'Identity' },
    { id: 'content', name: 'Chronicle' },
    { id: 'interactive', name: 'Nexus' },
    { id: 'quote', name: 'Wisdom' }
  ], []);

  useEffect(() => {
    setTotalSteps(sections.length);
  }, [sections, setTotalSteps]);

  useEffect(() => {
    if (metadata && metadata.theme) {
      setTheme(metadata.theme as any);
      if (tribeName) {
        markVisited(tribeName);
      }
    }
    return () => setTheme(baseTheme);
  }, [metadata, setTheme, tribeName, markVisited]);

  if (loading) {
    return (
      <PageWrapper className="bg-bg-base flex items-center justify-center min-h-screen w-full">
        <div className="flex flex-col items-center gap-8">
          <div className="w-24 h-24 border-2 border-accent/20 border-t-accent rounded-full animate-spin"></div>
          <p className="text-accent tracking-[0.3em] uppercase animate-pulse font-black text-xs">Synchronizing Cultural Data...</p>
        </div>
      </PageWrapper>
    );
  }

  if (error || !metadata) {
    return (
      <PageWrapper className="bg-bg-base flex flex-col items-center justify-center min-h-screen w-full">
        <p className="text-red-500 tracking-widest uppercase mb-4 font-bold text-xl">Archive Access Denied</p>
        <button onClick={() => navigate('/explore')} className="px-8 py-3 bg-accent text-bg-base font-bold uppercase tracking-widest hover:scale-105 transition-transform">Return to Nexus</button>
      </PageWrapper>
    );
  }

  const heroImageUrl = metadata.hero_image || '';

  const getStepIndex = (id: string) => sections.findIndex(s => s.id === id);
  
  const isVisible = (sectionId: string, minSubStep: number = 0) => {
    if (!presentationMode) return true;
    if (currentStep !== getStepIndex(sectionId)) return false;
    return subStep >= minSubStep;
  };

  return (
    <PageWrapper className={`bg-bg-base texture-grain-dark transition-all duration-700 min-h-screen w-full flex flex-col items-center ${presentationMode ? 'overflow-hidden max-h-screen' : ''}`}>
      {/* Sidebar Navigation */}
      <AnimatePresence>
        {presentationMode && (
          <motion.div 
            initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}
            className="fixed left-8 top-1/2 -translate-y-1/2 z-[60] hidden 2xl:flex flex-col gap-6"
          >
            {sections.map((s, i) => (
              <button key={s.id} onClick={() => setCurrentStep(i)} className="group relative flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full border-2 border-accent/20 transition-all duration-500 ${currentStep === i ? 'bg-accent scale-150' : 'bg-transparent hover:bg-accent/40'}`}></div>
                <span className={`absolute left-8 text-[10px] uppercase tracking-[0.4em] font-black transition-all duration-500 whitespace-nowrap ${currentStep === i ? 'text-accent opacity-100' : 'opacity-0 pointer-events-none'}`}>
                  {s.name}
                </span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section 
        className={`relative w-full transition-all duration-1000 ${presentationMode ? (currentStep === getStepIndex('hero') ? 'min-h-screen flex items-center justify-center z-10' : 'fixed inset-0 opacity-0 pointer-events-none z-0') : 'h-screen flex items-center justify-center'}`}
      >
        <div className="absolute inset-0 z-0">
          <motion.div 
            animate={{ scale: currentStep === getStepIndex('hero') ? 1.05 : 1.2, opacity: currentStep === getStepIndex('hero') ? 0.7 : 0 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full absolute inset-0"
          >
            <Image src={heroImageUrl} className="w-full h-full object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-bg-base via-transparent to-black/40"></div>
        </div>
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 100 }} animate={{ opacity: isVisible('hero', 0) ? 1 : 0, y: isVisible('hero', 0) ? 0 : 100 }} transition={{ duration: 1.2 }}>
            <motion.p animate={{ opacity: isVisible('hero', 1) ? 1 : 0 }} className="text-accent tracking-[0.5em] uppercase mb-8 text-sm font-black italic">{metadata.region}</motion.p>
            <h1 className={`font-black text-text-highlight mb-10 leading-none tracking-tighter transition-all duration-1000 ${presentationMode ? 'text-8xl md:text-[15vw]' : 'text-7xl md:text-[12vw]'}`} style={{ fontFamily: 'var(--font-heading)' }}>
              {metadata.name?.toUpperCase()}
            </h1>
            <motion.div animate={{ opacity: isVisible('hero', 2) ? 1 : 0 }} className="flex justify-center gap-6">
              {metadata.tags?.split(',').map((tag: string) => (
                <span key={tag} className="px-6 py-2 rounded-full border border-accent/20 text-[10px] uppercase tracking-widest bg-accent/5 backdrop-blur-xl font-bold text-accent">{tag.trim()}</span>
              ))}
            </motion.div>
          </motion.div>
        </Container>
      </section>

      {/* Content Section (Markdown) */}
      <section 
        className={`py-32 w-full transition-all duration-1000 ${presentationMode ? (currentStep === getStepIndex('content') ? 'min-h-screen overflow-y-auto z-10 px-12 md:px-32 lg:px-64' : 'fixed inset-0 opacity-0 pointer-events-none z-0') : 'min-h-screen'}`}
      >
        <Container>
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: isVisible('content', 0) ? 1 : 0 }}
            className="prose prose-invert prose-2xl max-w-none"
          >
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({node, ...props}) => <h2 className="text-6xl md:text-8xl font-black text-text-highlight mb-16 tracking-tighter leading-none mt-32" style={{ fontFamily: 'var(--font-heading)' }} {...props} />,
                h2: ({node, ...props}) => <h3 className="text-4xl md:text-5xl font-bold text-accent mb-8 tracking-tight mt-20" style={{ fontFamily: 'var(--font-heading)' }} {...props} />,
                p: ({node, ...props}) => <p className="text-xl md:text-2xl text-text-secondary leading-relaxed mb-10 font-light" {...props} />,
                li: ({node, ...props}) => <li className="text-lg md:text-xl text-text-secondary mb-4 list-disc ml-8" {...props} />,
                strong: ({node, ...props}) => <strong className="text-text-highlight font-bold" {...props} />,
              }}
            >
              {content}
            </ReactMarkdown>
          </motion.div>
        </Container>
      </section>

      {/* Interactive Nexus Section (Legacy Components) */}
      <section 
        className={`py-60 w-full bg-bg-section border-y border-white/5 transition-all duration-1000 ${presentationMode ? (currentStep === getStepIndex('interactive') ? 'min-h-screen flex items-center z-10' : 'fixed inset-0 opacity-0 pointer-events-none z-0') : 'min-h-screen'}`}
      >
        <Container>
           <div className="text-center mb-32">
              <p className="text-accent uppercase tracking-[0.6em] text-[10px] font-black mb-6">Interactive Archive</p>
              <h2 className="text-7xl md:text-9xl font-black text-text-highlight tracking-tighter leading-none" style={{ fontFamily: 'var(--font-heading)' }}>NEXUS</h2>
           </div>
           
           <div className="space-y-60">
              {/* Conditional rendering based on legacyData until fully migrated */}
              {legacyData?.rulers && (
                <div className="flex flex-col items-center">
                   <p className="text-accent uppercase tracking-[0.4em] text-[8px] font-black mb-10">Royal Lineage</p>
                   <FamilyTree rootNode={legacyData.rulers[0]} />
                </div>
              )}

              {legacyData?.timeline_events && (
                <div>
                   <p className="text-center text-accent uppercase tracking-[0.4em] text-[8px] font-black mb-20">Temporal Mapping</p>
                   <MapSync 
                    events={legacyData.timeline_events.map((e: any) => ({ ...e, id: e.id.toString(), regionId: (e as any).regions?.[0] || 'central' }))} 
                    activeEventId={activeEventId} 
                    onEventSelect={setActiveEventId} 
                   />
                </div>
              )}
           </div>
        </Container>
      </section>

      {/* Wisdom Section */}
      <section 
        className={`py-80 w-full bg-bg-section relative overflow-hidden transition-all duration-1000 ${presentationMode ? (currentStep === getStepIndex('quote') ? 'min-h-screen flex items-center z-10' : 'fixed inset-0 opacity-0 pointer-events-none z-0') : 'min-h-screen'}`}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] bg-accent/5 blur-[200px] rounded-full pointer-events-none" />
        <Container className="relative z-10 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: isVisible('quote', 1) ? 1 : 0, scale: isVisible('quote', 1) ? 1 : 0.8 }} transition={{ duration: 2 }}>
            <h2 className="text-6xl md:text-[8vw] font-black text-text-highlight leading-[0.9] mb-20 tracking-tighter italic" style={{ fontFamily: 'var(--font-heading)' }}>
              "The spirits of the land <br/> whisper to those <br/> who listen."
            </h2>
            <div className="w-24 h-[2px] bg-accent/40 mx-auto mb-10"></div>
            <p className="text-accent uppercase tracking-[1.5em] text-xs font-black opacity-40">THE END</p>
          </motion.div>
        </Container>
      </section>
    </PageWrapper>
  );
};

export default Tribe;
