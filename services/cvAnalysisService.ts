/**
 * CV Analysis Service (Mock)
 * 
 * This service simulates AI analysis of chat messages.
 * In production, this would call Gemini/OpenAI API to extract CV data.
 */

import { CVProfileData } from './cvGenerator';

/**
 * Mock function to extract CV data from chat messages
 * TODO: Replace with actual AI service (Gemini/OpenAI)
 */
export function analyzeChatMessages(messages: Array<{ role: string; content: string }>): CVProfileData {
  // Combine all user messages
  const userMessages = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content)
    .join(' ');

  // Mock extraction - In production, this would use AI to parse the text
  // For now, we'll create a sample CV based on common patterns
  
  // Extract name (look for "I'm", "My name is", etc.)
  const nameMatch = userMessages.match(/(?:I'?m|my name is|I am)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
  const name = nameMatch ? nameMatch[1] : 'John Doe';

  // Extract job title
  const jobTitleMatch = userMessages.match(/(?:I'?m a|I work as|position|role).*?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
  const jobTitle = jobTitleMatch ? jobTitleMatch[1] : 'Professional';

  // Mock data structure - In production, AI would extract this intelligently
  const profileData: CVProfileData = {
    name: name,
    jobTitle: jobTitle,
    bio: userMessages.substring(0, 200) + '...', // First 200 chars as bio
    email: extractEmail(userMessages),
    phone: extractPhone(userMessages),
    location: extractLocation(userMessages),
    education: [
      {
        degree: 'Bachelor of Science',
        school: 'University',
        period: '2015 - 2019',
        location: 'City, Country',
      },
    ],
    experience: [
      {
        title: 'Senior Professional',
        company: 'Company Name',
        period: '2020 - Present',
        description: 'Worked on various projects and achieved significant results.',
        location: 'City, Country',
      },
    ],
    skills: [
      { name: 'Skill 1', level: 90 },
      { name: 'Skill 2', level: 85 },
      { name: 'Skill 3', level: 80 },
    ],
    expertise: [
      { name: 'Domain 1', level: 90 },
      { name: 'Domain 2', level: 85 },
    ],
    certifications: [
      {
        name: 'Professional Certification',
        issuer: 'Certifying Body',
        period: '2020',
      },
    ],
    portfolio: [
      {
        platform: 'Portfolio',
        url: 'https://example.com',
        username: name.toLowerCase().replace(/\s+/g, ''),
      },
    ],
    socialMedia: [
      {
        platform: 'LinkedIn',
        handle: name.toLowerCase().replace(/\s+/g, ''),
        url: `https://linkedin.com/in/${name.toLowerCase().replace(/\s+/g, '')}`,
      },
    ],
    hobbies: [
      { name: 'Reading' },
      { name: 'Design' },
      { name: 'Travel' },
    ],
  };

  return profileData;
}

/**
 * Extract email from text
 */
function extractEmail(text: string): string | undefined {
  const emailMatch = text.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
  return emailMatch ? emailMatch[0] : undefined;
}

/**
 * Extract phone number from text
 */
function extractPhone(text: string): string | undefined {
  const phoneMatch = text.match(/(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/);
  return phoneMatch ? phoneMatch[0] : undefined;
}

/**
 * Extract location from text
 */
function extractLocation(text: string): string | undefined {
  // Simple pattern matching for common location formats
  const locationMatch = text.match(/(?:live in|from|located in|based in)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)/i);
  return locationMatch ? locationMatch[1] : undefined;
}

/**
 * Check if we have enough information to generate a CV
 */
export function hasEnoughData(messages: Array<{ role: string; content: string }>): boolean {
  const userMessages = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content)
    .join(' ');

  // Check if we have at least a name and some content
  const hasName = /(?:I'?m|my name is|I am)\s+[A-Z][a-z]+/i.test(userMessages);
  const hasContent = userMessages.length > 50;

  return hasName && hasContent;
}

