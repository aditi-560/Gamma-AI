import type { ReactNode } from 'react';

/**
 * HeroConversationLayout
 * Controls two-column responsive layout
 */

interface HeroConversationLayoutProps {
  leftPanel: ReactNode;
  rightPanel: ReactNode;
  bottomAction: ReactNode;
}

export const HeroConversationLayout = ({
  leftPanel,
  rightPanel,
  bottomAction,
}: HeroConversationLayoutProps) => {
  return (
    <main className="relative w-full h-full max-w-[1600px] flex items-center justify-center px-8 md:px-16 lg:px-24">
      
      {/* Two-Zone Balanced Layout */}
      <div className="w-full h-full flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-16 py-12">
        
        {/* LEFT SIDE: Introduction & Call to Action */}
        <div className="flex-1 flex flex-col justify-center items-center lg:items-start text-center lg:text-left space-y-6 z-10 max-w-2xl">
          {leftPanel}
        </div>

        {/* RIGHT SIDE: Image Conversation Card */}
        <div className="flex-1 flex items-center justify-center relative z-10 w-full max-w-2xl">
          {rightPanel}
        </div>
      </div>

      {/* Bottom Center: Action Button */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        {bottomAction}
      </div>
    </main>
  );
};
