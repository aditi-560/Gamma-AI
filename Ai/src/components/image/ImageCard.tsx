import { useEffect } from 'react';
import type { Status } from '../../types/status';

/**
 * ImageCard
 * Displays image and visual status effects
 * Extracts image description for AI context
 */

interface ImageCardProps {
  imageUrl: string;
  alt?: string;
  status: Status;
  onImageDescriptionChange?: (description: string) => void;
}

export const ImageCard = ({ 
  imageUrl, 
  alt = "Friendly AI Character", 
  status,
  onImageDescriptionChange
}: ImageCardProps) => {
  // Extract description from image when it loads
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      // Generate description from alt text and URL
      const urlParts = imageUrl.split('/');
      const fileName = urlParts[urlParts.length - 1];
      
      // Extract keywords from URL (Unsplash URLs often contain descriptive terms)
      const keywords = fileName
        .replace(/\?.*$/, '') // Remove query params
        .replace(/\.(jpg|jpeg|png|webp)$/i, '') // Remove extension
        .split('-')
        .filter(word => word.length > 2)
        .join(' ');
      
      const description = alt || keywords || 'A friendly scene';
      onImageDescriptionChange?.(description);
      
      console.log('🖼️ Image description extracted:', description);
    };
    
    img.onerror = () => {
      const fallback = alt || 'A friendly scene';
      onImageDescriptionChange?.(fallback);
    };
    
    img.src = imageUrl;
  }, [imageUrl, alt, onImageDescriptionChange]);
  return (
    <div className="relative w-full max-w-[450px] mx-auto">
      
      {/* Glow Effect Behind Image */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-400/30 to-purple-400/30 blur-[100px] rounded-full animate-pulse" />
      
      {/* Image Card with Float Animation */}
      <div className="relative w-full aspect-[3/4] rounded-[2.5rem] overflow-hidden border-4 border-white/60 shadow-[0_25px_100px_rgba(0,0,0,0.25)] transition-all duration-700 bg-white/10 backdrop-blur-sm animate-float">
        <img 
          src={imageUrl}
          alt={alt}
          className={`w-full h-full object-cover transition-all duration-1000 ${
            status === 'thinking' ? 'scale-110 blur-sm' : 'scale-100'
          }`}
        />
        
        {/* Status Overlay Effects */}
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          status === 'listening' ? 'bg-blue-400/20' : 'bg-transparent'
        }`} />
        <div className={`absolute inset-0 transition-opacity duration-500 ${
          status === 'speaking' ? 'bg-green-400/20' : 'bg-transparent'
        }`} />
        
        {/* Animated Border Glow */}
        {status !== 'idle' && (
          <div className={`absolute inset-0 rounded-[2.5rem] border-4 animate-pulse ${
            status === 'listening' ? 'border-blue-400/70' :
            status === 'speaking' ? 'border-green-400/70' :
            'border-purple-400/70'
          }`} />
        )}
      </div>

      {/* Float Animation Keyframes */}
      <style>{`
        @keyframes float {
          0%, 100% { 
            transform: translateY(0px) rotate(0deg); 
          }
          50% { 
            transform: translateY(-15px) rotate(1deg); 
          }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
