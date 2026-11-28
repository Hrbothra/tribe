import { motion } from 'framer-motion';

interface HeroProps {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string;
  className?: string;
}

const Hero = ({
  title,
  subtitle,
  ctaText,
  ctaLink,
  backgroundImage,
  className = ''
}: HeroProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`relative h-[90vh] bg-cover bg-center ${className}`}

      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/90 to-transparent" />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-6xl lg:text-8xl font-bold text-text-primary"
        >
          {title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-4 text-lg md:text-xl text-text-secondary max-w-2xl"
        >
          {subtitle}
        </motion.p>

        <motion.a
          href={ctaLink}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-8 inline-block"
        >
          <button className="px-6 py-3 bg-accent text-text-primary font-medium rounded-lg hover:bg-accent/90 transition-all">
            {ctaText}
          </button>
        </motion.a>
      </div>
    </motion.div>
  );
};

export default Hero;