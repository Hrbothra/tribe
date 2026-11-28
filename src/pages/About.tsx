import { motion } from 'framer-motion';
import PageWrapper from '../components/layout/PageWrapper';
import Container from '../components/layout/Container';
import { usePageContent } from '../hooks/useTribes';
import ReactMarkdown from 'react-markdown';
import { Image } from '../components/ui/Image';

const About = () => {
  const { content, metadata, loading } = usePageContent('about');

  if (loading) return <PageWrapper className="flex items-center justify-center"><div className="w-12 h-12 border-2 border-accent border-t-transparent rounded-full animate-spin"></div></PageWrapper>;

  return (
    <PageWrapper className="pt-32 pb-24 bg-bg-base texture-grain-dark">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-start">
           {/* Visual Side */}
           <div className="lg:col-span-5 sticky top-32">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
              >
                 <Image src={metadata?.hero_image} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
                 <div className="absolute inset-0 bg-gradient-to-t from-bg-base/80 to-transparent" />
              </motion.div>
           </div>

           {/* Content Side */}
           <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="prose prose-invert prose-2xl max-w-none"
              >
                 <ReactMarkdown 
                    components={{
                        h1: ({node, ...props}) => <h1 className="text-6xl md:text-7xl font-black text-text-highlight mb-12 tracking-tighter leading-none" style={{ fontFamily: 'var(--font-heading)' }} {...props} />,
                        h2: ({node, ...props}) => <h2 className="text-3xl font-bold text-accent mb-6 mt-16 uppercase tracking-widest" style={{ fontFamily: 'var(--font-heading)' }} {...props} />,
                        p: ({node, ...props}) => <p className="text-xl text-text-secondary leading-relaxed mb-8 font-light" {...props} />,
                    }}
                 >
                    {content}
                 </ReactMarkdown>
              </motion.div>
           </div>
        </div>
      </Container>
    </PageWrapper>
  );
};

export default About;
