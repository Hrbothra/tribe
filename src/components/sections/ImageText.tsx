import { useTheme } from '../../context/ThemeContext';
import { Image } from '../ui/Image';

interface ImageTextProps {
  imageSrc: string;
  heading: string;
  text: string;
  imagePosition?: 'left' | 'right';
  reverseOnMobile?: boolean;
  className?: string;
}

const ImageText = ({
  imageSrc,
  heading,
  text,
  imagePosition = 'left',
  reverseOnMobile = true,
  className = ''
}: ImageTextProps) => {
  const theme = useTheme() as any;
  const sectionSpacing = theme?.layout?.sectionSpacing || 'py-16';

  return (
    <section className={`${sectionSpacing} ${className}`}>
      <div className="grid gap-12 items-start">
        {(reverseOnMobile && imagePosition === 'right') ? (
          <>
            <div className="text-center md:text-left">
              <h2 className="text-text-primary font-heading mb-4 text-3xl md:text-4xl">{heading}</h2>
              <p className="text-text-secondary leading-relaxed break-words max-w-prose">{text}</p>
            </div>
            <div className="relative">
              <Image
                src={imageSrc}
                alt={heading}
                className="rounded-lg h-[400px] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bg-secondary/50 pointer-events-none" />
            </div>
          </>
        ) : (
          <>
            <div className="relative">
              <Image
                src={imageSrc}
                alt={heading}
                className="rounded-lg h-[400px] w-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-transparent to-bg-secondary/50 pointer-events-none" />
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-text-primary font-heading mb-4 text-3xl md:text-4xl">{heading}</h2>
              <p className="text-text-secondary leading-relaxed break-words max-w-prose">{text}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ImageText;