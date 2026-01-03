/**
 * CV Block Components
 *
 * Rendering components for CV-specific block types
 */

import React from 'react';
import { BlockData } from '../types';
import {
  Phone,
  Mail,
  MapPin,
  GraduationCap,
  Briefcase,
  Award,
  Link as LinkIcon,
  User,
  Heart,
  Users,
} from 'lucide-react';

interface CVBlockProps {
  block: BlockData;
}

// CV Header Block - Photo + Name + Job Title
export const CVHeaderBlock: React.FC<CVBlockProps> = ({ block }) => {
  const jobTitle = block.cvData?.jobTitle || block.subtext;

  return (
    <div className="w-full h-full p-4 md:p-6 flex flex-col items-center justify-start relative">
      {/* Decorative background elements */}
      <div className="absolute -top-2 -left-2 w-24 h-24 bg-[#DCEE34] rounded-2xl -z-10 rotate-12 opacity-80 mix-blend-multiply"></div>
      <div className="absolute top-8 right-8 w-16 h-16 bg-[#DCEE34] rounded-full -z-10 -rotate-12 opacity-60"></div>

      {/* Profile Photo */}
      {block.imageUrl && (
        <div className="relative w-32 h-32 md:w-40 md:h-40 mb-4 rounded-full overflow-hidden border-4 border-white shadow-lg">
          <img
            src={block.imageUrl}
            alt={block.title || 'Profile'}
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition duration-500"
          />
        </div>
      )}

      {/* Job Title Badge */}
      {jobTitle && (
        <div className="flex items-center gap-2 mb-4">
          <div className="bg-stone-900 rounded-full p-1.5 text-white">
            <User className="w-3 h-3" />
          </div>
          <div className="bg-[#DCEE34] px-4 py-1 rounded-full text-stone-900 font-semibold text-xs uppercase tracking-wide">
            {jobTitle}
          </div>
        </div>
      )}

      {/* Name */}
      <h1 className="text-3xl md:text-4xl font-semibold tracking-tight leading-tight text-stone-950 text-center">
        {block.title || 'Your Name'}
      </h1>
    </div>
  );
};

// CV Education Block
export const CVEducationBlock: React.FC<CVBlockProps> = ({ block }) => {
  const items = block.cvData?.items || [];

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-6">
        {block.title || 'Education'}
      </h2>
      <div className="space-y-6 border-l-2 border-stone-200 ml-3 pl-6 relative">
        {items.map((item, idx) => (
          <div key={idx} className="relative">
            {item.period && (
              <span className="absolute -left-[50px] top-0 bg-[#DCEE34] text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap">
                {item.period}
              </span>
            )}
            <h3 className="text-base md:text-lg font-medium text-stone-900">{item.title}</h3>
            <p className="text-sm md:text-base text-stone-600 mt-1">
              {item.subtitle}
              {item.location && ` / ${item.location}`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

// CV Skills Block
export const CVSkillsBlock: React.FC<CVBlockProps> = ({ block }) => {
  const skills = block.cvData?.skills || [];

  return (
    <div className="w-full h-full p-4 md:p-6 bg-stone-100 rounded-xl">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Skills'}
      </h2>
      <div className="space-y-3">
        {skills.map((skill, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-stone-800 flex items-center justify-center text-white text-[10px] font-bold">
              {skill.name.substring(0, 2).toUpperCase()}
            </div>
            <span className="w-20 text-sm font-medium">{skill.name}</span>
            <div className="flex-1 h-2 bg-stone-300 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#DCEE34] transition-all"
                style={{ width: `${skill.level || 80}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// CV Experience Block
export const CVExperienceBlock: React.FC<CVBlockProps> = ({ block }) => {
  const items = block.cvData?.items || [];

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Work Experience'}
      </h2>
      <div className="space-y-4">
        {items.map((item, idx) => (
          <div key={idx} className="bg-[#EFECE6] p-4 md:p-6 rounded-xl">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
              <div>
                <h3 className="text-lg md:text-xl font-medium text-stone-900">{item.title}</h3>
                <p className="text-base md:text-lg text-stone-600">{item.subtitle}</p>
              </div>
              {item.period && (
                <span className="bg-[#DCEE34] px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                  {item.period}
                </span>
              )}
            </div>
            {item.description && (
              <p className="text-sm md:text-base text-stone-600 leading-relaxed mt-2">
                {item.description}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// CV Contact Block
export const CVContactBlock: React.FC<CVBlockProps> = ({ block }) => {
  const contact = block.cvData?.contactInfo;

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Contact'}
      </h2>
      <ul className="space-y-3">
        {contact?.phone && (
          <li className="flex items-center gap-3">
            <div className="bg-stone-900 text-white p-1.5 rounded-full">
              <Phone className="w-3 h-3" />
            </div>
            <span className="text-sm md:text-base">{contact.phone}</span>
          </li>
        )}
        {contact?.email && (
          <li className="flex items-center gap-3">
            <div className="bg-stone-900 text-white p-1.5 rounded-full">
              <Mail className="w-3 h-3" />
            </div>
            <span className="text-sm md:text-base">{contact.email}</span>
          </li>
        )}
        {contact?.location && (
          <li className="flex items-center gap-3">
            <div className="bg-stone-900 text-white p-1.5 rounded-full">
              <MapPin className="w-3 h-3" />
            </div>
            <span className="text-sm md:text-base">{contact.location}</span>
          </li>
        )}
        {contact?.website && (
          <li className="flex items-center gap-3">
            <div className="bg-stone-900 text-white p-1.5 rounded-full">
              <LinkIcon className="w-3 h-3" />
            </div>
            <a
              href={contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm md:text-base text-blue-600 hover:underline"
            >
              {contact.website}
            </a>
          </li>
        )}
      </ul>
    </div>
  );
};

// CV Summary Block
export const CVSummaryBlock: React.FC<CVBlockProps> = ({ block }) => {
  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Profile'}
      </h2>
      <div className="bg-[#EFECE6] p-4 md:p-6 rounded-xl">
        <p className="text-sm md:text-base leading-relaxed text-stone-700 whitespace-pre-wrap">
          {block.content || block.cvData?.items?.[0]?.description || 'Your professional summary...'}
        </p>
      </div>
    </div>
  );
};

// CV Expertise Block
export const CVExpertiseBlock: React.FC<CVBlockProps> = ({ block }) => {
  const skills = block.cvData?.skills || [];

  return (
    <div className="w-full h-full p-4 md:p-6 bg-stone-100 rounded-xl">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Expertise'}
      </h2>
      <div className="space-y-3">
        {skills.map((skill, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <div className="w-5 h-5 text-stone-700">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="w-24 text-sm font-medium">{skill.name}</span>
            <div className="flex-1 h-2 bg-stone-300 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#DCEE34] transition-all"
                style={{ width: `${skill.level || 85}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// CV Certification Block
export const CVCertificationBlock: React.FC<CVBlockProps> = ({ block }) => {
  const items = block.cvData?.items || [];

  return (
    <div className="w-full h-full p-4 md:p-6 bg-stone-100 rounded-xl">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Certification'}
      </h2>
      <div className="space-y-4 border-l-2 border-stone-200 ml-3 pl-6 relative">
        {items.map((item, idx) => (
          <div key={idx} className="relative">
            {item.period && (
              <span className="absolute -left-[50px] top-0 bg-[#DCEE34] text-xs font-semibold px-2 py-1 rounded-full whitespace-nowrap">
                {item.period}
              </span>
            )}
            <h3 className="text-base md:text-lg font-medium text-stone-900">{item.title}</h3>
            <p className="text-sm md:text-base text-stone-600 mt-1">{item.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// CV Portfolio Block
export const CVPortfolioBlock: React.FC<CVBlockProps> = ({ block }) => {
  const links = block.cvData?.portfolioLinks || [];

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Portfolio'}
      </h2>
      {links.map((link, idx) => (
        <div key={idx} className="flex items-center justify-between mb-3">
          <div>
            <p className="text-base md:text-lg font-medium">{link.platform}</p>
            {link.username && <p className="text-base text-stone-600">{link.username}</p>}
            {link.url && (
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-600 hover:underline"
              >
                {link.url}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

// CV Hobbies Block
export const CVHobbiesBlock: React.FC<CVBlockProps> = ({ block }) => {
  const hobbies = block.cvData?.hobbies || [];

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Hobby & Interest'}
      </h2>
      <div className="bg-[#EFECE6] p-4 md:p-6 rounded-xl flex flex-wrap justify-around items-center gap-4">
        {hobbies.map((hobby, idx) => (
          <div key={idx} className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#DCEE34] rounded-full flex items-center justify-center border-2 border-[#DCEE34]">
              <Heart className="w-6 h-6 md:w-8 md:h-8 text-stone-900" />
            </div>
            <span className="text-sm md:text-base font-medium">{hobby.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// CV References Block
export const CVReferencesBlock: React.FC<CVBlockProps> = ({ block }) => {
  const references = block.cvData?.references || [];

  return (
    <div className="w-full h-full p-4 md:p-6">
      <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-4">
        {block.title || 'Reference'}
      </h2>
      <div className="bg-[#EFECE6] p-4 md:p-6 rounded-xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        {references.map((ref, idx) => (
          <div key={idx} className={idx > 0 ? 'md:pl-8 md:border-l border-stone-300' : ''}>
            <h3 className="text-base md:text-lg font-medium text-stone-900">{ref.name}</h3>
            <p className="text-sm md:text-base text-stone-600 mb-2">{ref.position}</p>
            {ref.email && <p className="text-xs md:text-sm text-stone-500">Email: {ref.email}</p>}
            {ref.phone && <p className="text-xs md:text-sm text-stone-500">Phone: {ref.phone}</p>}
          </div>
        ))}
      </div>
    </div>
  );
};
