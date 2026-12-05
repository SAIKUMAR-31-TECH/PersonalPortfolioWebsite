import React from 'react';
import { ShaderBackdrop, type ShaderBackdropProps } from './ShaderBackdrop';
import {
  SECTION_BACKDROP_CONFIGS,
  type PortfolioSectionBackdropKey,
} from './sectionBackdropConfigs';

export interface SectionBackdropProps extends Partial<ShaderBackdropProps> {
  section: PortfolioSectionBackdropKey;
}

export const SectionBackdrop: React.FC<SectionBackdropProps> = ({ section, ...overrides }) => {
  const baseConfig = SECTION_BACKDROP_CONFIGS[section];
  return (
    <ShaderBackdrop
      {...baseConfig}
      {...overrides}
      params={{ ...(baseConfig.params || {}), ...(overrides.params || {}) }}
    />
  );
};

export const AboutSilkBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="about" {...props} />
);

export const SkillsFlowBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="skills" {...props} />
);

export const ProjectsPrismBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="projects" {...props} />
);

export const EducationWavesBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="education" {...props} />
);

export const ExperienceBarsBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="experience" {...props} />
);

export const ContactFormsBackdrop: React.FC<Partial<ShaderBackdropProps>> = (props) => (
  <SectionBackdrop section="contact" {...props} />
);
