import React from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { burnControls } from '../../lib/burnControls';
import { IMMERSIVE_SCROLL_MEDIA_QUERY } from '../../lib/motionEnvironment';

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Connects post-hero sections with scrub-tied sheet inset transitions and drives
 * the WebGL Ember Burn transition into Contact without altering the Home section.
 */
export const SectionTransitions: React.FC = () => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(IMMERSIVE_SCROLL_MEDIA_QUERY, () => {
      const sheetSections = ['#about', '#skills', '#projects', '#education', '#experience']
        .map((sel) => document.querySelector<HTMLElement>(sel))
        .filter(Boolean) as HTMLElement[];

      const triggers: ScrollTrigger[] = [];

      // Scrub-tied incoming sheet un-clip across non-Home sections
      sheetSections.forEach((sec) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sec,
            start: 'top 96%',
            end: 'top 35%',
            scrub: true,
          },
        });
        if (tl.scrollTrigger) triggers.push(tl.scrollTrigger);

        tl.fromTo(
          sec,
          { clipPath: 'inset(0% 2.5% 0% 2.5% round 28px 28px 0px 0px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none' }
        );
      });

      // Ember burn boundary choreography for Contact entry
      const contactEl = document.querySelector<HTMLElement>('#contact');
      if (contactEl) {
        const burnProxy = { value: 0 };
        let headlineFired = false;

        const burnTl = gsap.timeline({
          scrollTrigger: {
            trigger: contactEl,
            start: 'top 95%',
            end: 'top 15%',
            scrub: true,
            onToggle: (self) => {
              burnControls.setActive(self.isActive);
              if (!self.isActive && self.progress <= 0.02) {
                burnControls.setProgress(0);
              }
            },
          },
        });
        if (burnTl.scrollTrigger) triggers.push(burnTl.scrollTrigger);

        burnTl.to(
          burnProxy,
          {
            value: 1,
            ease: 'none',
            duration: 1,
            onUpdate: () => {
              burnControls.setProgress(burnProxy.value);
              burnControls.invalidate();
              if (!headlineFired && burnProxy.value >= 0.42) {
                headlineFired = true;
                burnControls.fireHeadline(true);
              } else if (headlineFired && burnProxy.value < 0.25) {
                headlineFired = false;
                burnControls.fireHeadline(false);
              }
            },
          },
          0
        );

        burnTl.fromTo(
          contactEl,
          { clipPath: 'inset(12% 2% 0% 2% round 24px 24px 0px 0px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', ease: 'none', duration: 0.75 },
          0.1
        );
      }

      return () => {
        triggers.forEach((t) => t.kill());
        burnControls.setActive(false);
        burnControls.setProgress(0);
        burnControls.invalidate();
        [...sheetSections, contactEl].forEach((el) => {
          if (el) gsap.set(el, { clearProps: 'clipPath,transform' });
        });
      };
    });

    return () => mm.revert();
  });

  return null;
};
