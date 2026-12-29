/**
 * Central Portfolio Data — Edit this single file to update the entire site.
 * Items marked with `placeholder: true` render with a subtle dashed outline
 * so you can easily spot what still needs to be filled in.
 */

export const PROFILE = {
  initials: 'GDM',
  name: 'Gene David Mendoza',
  eyebrow: 'Pre-Medical Student · BYU-Idaho · Educator & Builder',
  headline:
    'Preparing for a career in medicine, drawn to the nervous system and thoracic anatomy.',
  lead:
    'I build open-access science resources and tutor BYU-Idaho biology and chemistry students while pursuing clinical training toward becoming a physician.',

  // Optional: set to e.g. 'assets/headshot.jpg' once you add a photo.
  headshotUrl: '',
  // Optional: set to e.g. 'assets/cv.pdf' once your CV PDF is exported.
  cvUrl: '',

  linkedinUrl: 'https://www.linkedin.com/in/gene-david-mendoza/',
  githubUrl: 'https://github.com/mgenedavid',
  // Set your preferred public contact email before making the repo public.
  email: '',
  // Optional scheduling link for tutoring or meetings.
  calendlyUrl: '',

  certStatusTag: 'Draft · Updating after upcoming certifications',

  snapshot: [
    {
      label: 'Education',
      value: 'BYU-Idaho',
      sub: '[ADD: Major & Grad Year]'
    },
    {
      label: 'Areas of Interest',
      value: 'Neuro & Thoracic',
      sub: 'Neurology, Neurosurgery, Thoracic Surgery'
    },
    {
      label: 'Clinical Hours',
      value: '[ADD: Total Hrs]',
      sub: 'Direct care + shadowing'
    },
    {
      label: 'Certifications',
      value: 'In Progress',
      sub: 'Target update: ~2 months'
    }
  ],

  aboutParagraphs: [
    "[ADD: Paragraph 1] Share what sparked your commitment to medicine and how hands-on coursework—especially BIO 460 (Human Anatomy w/ Lab, including the thoracic region), CHEM 481 (Biochemistry I), and organic chemistry—deepened your interest in neurology, neurosurgery, and thoracic surgery.",
    "[ADD: Paragraph 2] Explain why tutoring peers and building free academic tools reflects how you hope to practice medicine: communicating clearly, staying organized under pressure, and serving the people around you."
  ],

  coursework: [
    { code: 'BIO 460', title: 'Human Anatomy w/ Lab (incl. Thoracic region)' },
    { code: 'CHEM 481', title: 'Biochemistry I' },
    { code: 'CHEM 352', title: 'Organic Chemistry II' },
    { code: 'CHEM 106', title: 'General Chemistry II' },
    { code: 'BIO 181', title: 'Introduction to Biology II' },
    { code: '[ADD]', title: 'Neuroscience, Physiology, Physics, or Honors' }
  ],

  // Replace these placeholders once your certifications are complete.
  // Tip: Avoid publishing sensitive license IDs publicly.
  certifications: [
    {
      title: '[Certification Slot 1]',
      issuer: 'Issuing Organization',
      date: 'YYYY',
      details: 'e.g., BLS / CPR (AHA), EMT-B, CNA, or Phlebotomy.',
      placeholder: true
    },
    {
      title: '[Certification Slot 2]',
      issuer: 'Issuing Organization',
      date: 'YYYY',
      details: 'e.g., Medical Scribe, EKG Tech, or Research Ethics (CITI).',
      placeholder: true
    },
    {
      title: '[Certification Slot 3]',
      issuer: 'Issuing Organization',
      date: 'YYYY',
      details: 'e.g., Stop the Bleed, HIPAA Compliance, or Lab Safety.',
      placeholder: true
    }
  ],

  // Keep patient-care and shadowing descriptions strictly HIPAA-safe (no patient identifiers).
  experience: [
    {
      role: '[ADD: Clinical Role]',
      org: 'Hospital / Clinic Name',
      date: '[Dates · Hrs]',
      bullets: [
        'Describe direct patient care responsibilities and clinical skills practiced.',
        'Note one concrete takeaway about teamwork or patient communication.'
      ],
      placeholder: true
    },
    {
      role: '[ADD: Physician Shadowing]',
      org: 'Specialty & Setting (Neurology / Neurosurgery / Thoracic Surgery)',
      date: '[Dates · Hrs]',
      bullets: [
        'Summarize procedures, rounds, or clinic workflow observed (no patient identifiers).'
      ],
      placeholder: true
    },
    {
      role: '[ADD: Research or Lab Experience]',
      org: 'PI / Department / Institution',
      date: '[Dates]',
      bullets: [
        'Briefly state the research question, methods used, and any posters or presentations.'
      ],
      placeholder: true
    }
  ],

  // Pre-filled with verified public GitHub repositories.
  projects: [
    {
      eyebrow: 'Open-Access Study Hub',
      title: 'Margin Notes',
      description:
        'Free notes, flashcards, and original ACS-style practice quizzes covering BYU-Idaho BIO 181, BIO 460 (Human Anatomy w/ Lab), CHEM 106, CHEM 352, and CHEM 481.',
      tags: ['Anatomy', 'Biochemistry', 'Education'],
      linkLabel: 'View repo →',
      linkUrl: 'https://github.com/mgenedavid/byui-science-study-hub'
    },
    {
      eyebrow: 'Academic Planning Platform',
      title: 'BYUI Pre-Med Course Guide',
      description:
        'Independent pre-med course guide and semester planner featuring 53 BYU-Idaho courses, prerequisite transparency, Plan A vs. Plan B comparisons, and advisor-ready printouts.',
      tags: ['Advising Tool', '53 Courses'],
      linkLabel: 'View repo →',
      linkUrl: 'https://github.com/mgenedavid/BYUI-premed-guide'
    }
  ],

  service: [
    {
      eyebrow: 'Teaching',
      title: '1-on-1 Science Tutoring',
      description:
        'Individual tutoring for BYU-Idaho biology and chemistry students. [ADD: Hours, subjects, or number of students supported.]',
      placeholder: false
    },
    {
      eyebrow: 'Volunteering & Leadership',
      title: '[ADD: Community Service & Campus Roles]',
      description:
        'Add non-clinical volunteering, campus clubs, mission/service experience, or mentoring roles from your updated LinkedIn.',
      placeholder: true
    }
  ],

  contactHeading: 'Open to physician shadowing, research collaborations, and mentorship.',
  contactNote:
    'If you are a clinician, investigator, or student interested in connecting, feel free to reach out via LinkedIn or email once published.'
};
