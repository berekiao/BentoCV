/**
 * CV Generator Service
 * 
 * Generates CV blocks from analyzed profile data
 */

import { BlockData, BlockType, UserProfile, SiteData } from '../types';

export interface CVProfileData {
  // Personal Info
  name: string;
  jobTitle?: string;
  bio?: string;
  avatarUrl?: string;
  email?: string;
  phone?: string;
  location?: string;
  website?: string;

  // Education
  education?: Array<{
    degree: string;
    school: string;
    period: string;
    location?: string;
  }>;

  // Work Experience
  experience?: Array<{
    title: string;
    company: string;
    period: string;
    description: string;
    location?: string;
  }>;

  // Skills
  skills?: Array<{
    name: string;
    level?: number; // 0-100
    category?: string;
  }>;

  // Expertise
  expertise?: Array<{
    name: string;
    level?: number;
  }>;

  // Certifications
  certifications?: Array<{
    name: string;
    issuer: string;
    period: string;
  }>;

  // Portfolio
  portfolio?: Array<{
    platform: string;
    url: string;
    username?: string;
  }>;

  // Social Media
  socialMedia?: Array<{
    platform: string;
    handle: string;
    url?: string;
  }>;

  // Hobbies
  hobbies?: Array<{
    name: string;
  }>;

  // References
  references?: Array<{
    name: string;
    position: string;
    email?: string;
    phone?: string;
  }>;
}

/**
 * Generate CV blocks from profile data
 */
export function generateCVBlocks(profileData: CVProfileData): BlockData[] {
  const blocks: BlockData[] = [];
  let currentRow = 1;

  // LEFT COLUMN (columns 1-4)
  const LEFT_COL = 1;
  const LEFT_SPAN = 4;

  // RIGHT COLUMN (columns 5-9)
  const RIGHT_COL = 5;
  const RIGHT_SPAN = 9;

  // CV Header (Left Column, Row 1)
  blocks.push({
    id: `cv-header-${Date.now()}`,
    type: BlockType.CV_HEADER,
    colSpan: LEFT_SPAN,
    rowSpan: 8,
    gridColumn: LEFT_COL,
    gridRow: currentRow,
    title: profileData.name,
    subtext: profileData.jobTitle || 'Professional',
    imageUrl: profileData.avatarUrl || '',
    color: 'bg-stone-50',
    textColor: 'text-stone-900',
    cvData: {
      jobTitle: profileData.jobTitle,
    },
  });
  currentRow += 8;

  // Education (Left Column)
  if (profileData.education && profileData.education.length > 0) {
    const educationHeight = Math.max(6, profileData.education.length * 3 + 2);
    blocks.push({
      id: `cv-education-${Date.now()}`,
      type: BlockType.CV_EDUCATION,
      colSpan: LEFT_SPAN,
      rowSpan: educationHeight,
      gridColumn: LEFT_COL,
      gridRow: currentRow,
      title: 'Education',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        items: profileData.education.map((edu) => ({
          title: edu.degree,
          subtitle: edu.school,
          period: edu.period,
          location: edu.location,
        })),
      },
    });
    currentRow += educationHeight;
  }

  // Skills (Left Column)
  if (profileData.skills && profileData.skills.length > 0) {
    const skillsHeight = Math.max(6, Math.ceil(profileData.skills.length / 2) * 2 + 2);
    blocks.push({
      id: `cv-skills-${Date.now()}`,
      type: BlockType.CV_SKILLS,
      colSpan: LEFT_SPAN,
      rowSpan: skillsHeight,
      gridColumn: LEFT_COL,
      gridRow: currentRow,
      title: 'Skills',
      color: 'bg-stone-100',
      textColor: 'text-stone-900',
      cvData: {
        skills: profileData.skills.map((skill) => ({
          name: skill.name,
          level: skill.level || 80,
        })),
      },
    });
    currentRow += skillsHeight;
  }

  // Expertise (Left Column)
  if (profileData.expertise && profileData.expertise.length > 0) {
    const expertiseHeight = Math.max(6, Math.ceil(profileData.expertise.length / 2) * 2 + 2);
    blocks.push({
      id: `cv-expertise-${Date.now()}`,
      type: BlockType.CV_EXPERTISE,
      colSpan: LEFT_SPAN,
      rowSpan: expertiseHeight,
      gridColumn: LEFT_COL,
      gridRow: currentRow,
      title: 'Expertise',
      color: 'bg-stone-100',
      textColor: 'text-stone-900',
      cvData: {
        skills: profileData.expertise.map((exp) => ({
          name: exp.name,
          level: exp.level || 85,
        })),
      },
    });
    currentRow += expertiseHeight;
  }

  // Certifications (Left Column)
  if (profileData.certifications && profileData.certifications.length > 0) {
    const certHeight = Math.max(6, profileData.certifications.length * 3 + 2);
    blocks.push({
      id: `cv-certification-${Date.now()}`,
      type: BlockType.CV_CERTIFICATION,
      colSpan: LEFT_SPAN,
      rowSpan: certHeight,
      gridColumn: LEFT_COL,
      gridRow: currentRow,
      title: 'Certification',
      color: 'bg-stone-100',
      textColor: 'text-stone-900',
      cvData: {
        items: profileData.certifications.map((cert) => ({
          title: cert.name,
          subtitle: cert.issuer,
          period: cert.period,
        })),
      },
    });
  }

  // RIGHT COLUMN - Start from row 1
  let rightRow = 1;

  // Portfolio & Contact (Right Column, Row 1)
  if (profileData.portfolio && profileData.portfolio.length > 0) {
    blocks.push({
      id: `cv-portfolio-${Date.now()}`,
      type: BlockType.CV_PORTFOLIO,
      colSpan: 5,
      rowSpan: 4,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Portfolio',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        portfolioLinks: profileData.portfolio,
      },
    });
  }

  // Contact (Right Column, Row 1, next to Portfolio)
  if (profileData.email || profileData.phone || profileData.location) {
    blocks.push({
      id: `cv-contact-${Date.now()}`,
      type: BlockType.CV_CONTACT,
      colSpan: 4,
      rowSpan: 4,
      gridColumn: RIGHT_COL + 5,
      gridRow: rightRow,
      title: 'Contact',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        contactInfo: {
          email: profileData.email,
          phone: profileData.phone,
          location: profileData.location,
          website: profileData.website,
        },
      },
    });
  }
  rightRow += 4;

  // Profile Summary (Right Column)
  if (profileData.bio) {
    blocks.push({
      id: `cv-summary-${Date.now()}`,
      type: BlockType.CV_SUMMARY,
      colSpan: RIGHT_SPAN,
      rowSpan: 4,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Profile',
      content: profileData.bio,
      color: 'bg-stone-100',
      textColor: 'text-stone-700',
    });
    rightRow += 4;
  }

  // Work Experience (Right Column)
  if (profileData.experience && profileData.experience.length > 0) {
    const experienceHeight = profileData.experience.length * 6 + 2;
    blocks.push({
      id: `cv-experience-${Date.now()}`,
      type: BlockType.CV_EXPERIENCE,
      colSpan: RIGHT_SPAN,
      rowSpan: experienceHeight,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Work Experience',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        items: profileData.experience.map((exp) => ({
          title: exp.title,
          subtitle: exp.company,
          period: exp.period,
          description: exp.description,
          location: exp.location,
        })),
      },
    });
    rightRow += experienceHeight;
  }

  // Hobbies (Right Column)
  if (profileData.hobbies && profileData.hobbies.length > 0) {
    blocks.push({
      id: `cv-hobbies-${Date.now()}`,
      type: BlockType.CV_HOBBIES,
      colSpan: RIGHT_SPAN,
      rowSpan: 4,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Hobby & Interest',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        hobbies: profileData.hobbies,
      },
    });
    rightRow += 4;
  }

  // References (Right Column)
  if (profileData.references && profileData.references.length > 0) {
    const refHeight = Math.max(4, profileData.references.length * 3 + 2);
    blocks.push({
      id: `cv-references-${Date.now()}`,
      type: BlockType.CV_REFERENCES,
      colSpan: RIGHT_SPAN,
      rowSpan: refHeight,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Reference',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        references: profileData.references,
      },
    });
    rightRow += refHeight;
  }

  // Social Media (Right Column)
  if (profileData.socialMedia && profileData.socialMedia.length > 0) {
    blocks.push({
      id: `cv-social-${Date.now()}`,
      type: BlockType.SOCIAL,
      colSpan: RIGHT_SPAN,
      rowSpan: 4,
      gridColumn: RIGHT_COL,
      gridRow: rightRow,
      title: 'Social Media',
      color: 'bg-stone-50',
      textColor: 'text-stone-900',
      cvData: {
        portfolioLinks: profileData.socialMedia.map((social) => ({
          platform: social.platform,
          url: social.url || '',
          username: social.handle,
        })),
      },
    });
  }

  return blocks;
}

/**
 * Generate UserProfile from CV data
 */
export function generateCVProfile(profileData: CVProfileData): UserProfile {
  return {
    name: profileData.name,
    bio: profileData.bio || '',
    avatarUrl: profileData.avatarUrl || '',
    theme: 'light',
    primaryColor: '#DCEE34', // Yellow-green from the CV template
    backgroundColor: '#FBF9F4', // Beige background from template
    avatarStyle: {
      shape: 'circle',
      shadow: true,
      border: true,
      borderColor: '#ffffff',
      borderWidth: 4,
    },
  };
}

/**
 * Generate complete SiteData from CV profile
 */
export function generateCVSiteData(profileData: CVProfileData): SiteData {
  return {
    profile: generateCVProfile(profileData),
    blocks: generateCVBlocks(profileData),
    gridVersion: 1,
  };
}

