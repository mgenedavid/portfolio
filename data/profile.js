/**
 * Central Portfolio Data — Edit this single file to update the entire site.
 *
 * Dual-track honesty:
 * - Current / completed roles and credentials are listed in main sections.
 * - Planned milestones are separated in `roadmap2027` so visitors can clearly
 *   distinguish earned credentials from items in progress.
 * - Items marked `placeholder: true` show a subtle dashed border so you can
 *   spot remaining details to verify or fill in later.
 */

export const PROFILE = {
  initials: 'GDM',
  name: 'Gene David Mendoza',
  pronouns: 'He/Him',
  location: 'Rexburg, Idaho',
  eyebrow: 'Biomedical Science Student · BYU-Idaho · Aspiring Physician',
  headline:
    'Biomedical science student, researcher, and educator preparing for a career in medicine.',
  lead:
    'Drawn to neurology, neurosurgery, and thoracic surgery—combining Parkinson’s disease neural regeneration research, peer mentoring, STEM tutoring, and open-access academic tools.',

  // Optional: add files to assets/ and update these paths when ready.
  headshotUrl: '',
  cvUrl: '',

  linkedinUrl: 'https://www.linkedin.com/in/gene-david-mendoza/',
  githubUrl: 'https://github.com/mgenedavid',
  // Add your preferred public contact email before switching the repo to public.
  email: '',
  calendlyUrl: '',

  certStatusTag: '4 Active · EMT Pending Exam (2027)',

  snapshot: [
    {
      label: 'Education',
      value: 'BYU-Idaho',
      sub: 'B.S. Biomedical Science · Chem Minor'
    },
    {
      label: 'Clinical Focus',
      value: 'Neuro & Thoracic',
      sub: 'Neurology, Neurosurgery, Thoracic Surgery'
    },
    {
      label: 'Languages',
      value: '3 Languages',
      sub: 'Spanish (Native), English, Portuguese'
    },
    {
      label: 'Certifications',
      value: 'BLS, QPR, HAZMAT, ICS-100',
      sub: 'EMT certification pending (2027)'
    }
  ],

  aboutParagraphs: [
    'I am a Biomedical Science student at Brigham Young University–Idaho (Chemistry minor) working toward becoming a physician, with strong interests in neurology, neurosurgery, and thoracic cavity surgery.',
    'My work centers on understanding the nervous system and supporting others through rigorous coursework—from assisting faculty in Parkinson’s disease and neural regeneration research to tutoring General Chemistry II, Biology I & II, and Neurobiology and mentoring 40 incoming university students.',
    'Outside the lab and classroom, I build free academic web platforms for BYU-Idaho pre-med and science students, volunteer in community support roles, and am working on an independent book manuscript.'
  ],

  education: [
    {
      school: 'Brigham Young University – Idaho',
      degree: 'B.S. in Biomedical Sciences (General)',
      details: 'Major: Biomedical Science · Minor: Chemistry · In progress',
      dates: 'Apr 2024 – 2028',
      note: 'Core coursework includes BIO 460 (Human Anatomy w/ Lab, incl. Thoracic region), CHEM 481 (Biochemistry I), CHEM 352 (Organic Chemistry II), CHEM 106 (General Chemistry II), and BIO 181 (Intro to Biology II).'
    },
    {
      school: 'BYU–Pathway Worldwide',
      degree: 'Associate’s Degree, Self-Development & Spiritual Growth',
      details: 'Includes Pathway Connect Certificate',
      dates: '2020 – 2022',
      note: 'Foundational skills in self-reliance, professional communication, and leadership.'
    }
  ],

  languages: [
    { name: 'Spanish', level: 'Native / Bilingual' },
    { name: 'English', level: 'Fluent' },
    { name: 'Portuguese', level: 'Limited Working Proficiency' }
  ],

  skills: [
    'Neuroscience',
    'Neurobiology',
    'Microscopy',
    'Scientific Research',
    'STEM Tutoring',
    'Peer Mentoring',
    'Leadership',
    'Strategic Data Analysis',
    'Operations & Administration'
  ],

  // Active certifications. Avoid publishing sensitive license IDs publicly.
  certifications: [
    {
      title: 'Basic Life Support (BLS) for Healthcare Providers',
      issuer: 'American Heart Association',
      date: 'May 2026 – May 2028',
      details: 'Healthcare-provider CPR and emergency cardiovascular life support.',
      status: 'Active',
      placeholder: false
    },
    {
      title: 'QPR Gatekeeper Certificate',
      issuer: 'QPR Institute',
      date: 'Oct 2025 – Oct 2027',
      details: 'Suicide prevention and crisis intervention training.',
      status: 'Active',
      placeholder: false
    },
    {
      title: 'HAZMAT Certification',
      issuer: '[ADD: Issuing Organization]',
      date: '[ADD: Issue / Exp Date]',
      details: 'Hazardous materials awareness/training.',
      status: 'Active',
      placeholder: true
    },
    {
      title: 'ICS-100',
      issuer: 'FEMA / EMI [Verify]',
      date: '[ADD: Issue Date]',
      details: 'Introduction to the Incident Command System.',
      status: 'Active',
      placeholder: true
    },
    {
      title: 'EMT Certification',
      issuer: '[ADD: Program / Registry]',
      date: 'Target: 2027',
      details: 'Pending examination; planned bridge toward EMT clinical experience.',
      status: 'Pending Exam',
      placeholder: true
    }
  ],

  // Grouped for clear review by physicians, PIs, and admissions committees.
  experience: [
    {
      role: 'Research Assistant',
      org: 'Brigham Young University – Idaho · Rexburg, ID',
      date: 'Jan 2026 – Present',
      category: 'Research',
      bullets: [
        'Assist faculty researchers investigating neuronal regeneration in a Parkinson’s disease animal model to evaluate potential neuroprotective therapies. [Verify exact compound name from LinkedIn before publishing.]',
        'Skills: Neuroscience, Neurobiology, Microscopy, Scientific Research.'
      ],
      placeholder: false
    },
    {
      role: 'Physician Shadowing',
      org: '[ADD: Specialty(ies), Clinic/Hospital]',
      date: '[ADD: Dates · Hrs]',
      category: 'Clinical',
      bullets: [
        'Ongoing physician shadowing exposure. [ADD: Specialties observed—e.g., neurology, neurosurgery, thoracic surgery—and total hours, strictly HIPAA-safe with zero patient identifiers.]'
      ],
      placeholder: true
    },
    {
      role: 'Student Mentor',
      org: 'Brigham Young University – Idaho · Rexburg, ID',
      date: 'Sep 2025 – Present',
      category: 'Mentorship',
      bullets: [
        'Mentored 40 incoming students through one-on-one meetings throughout the semester, offering consistent academic and personal support during their transition to university coursework.'
      ],
      placeholder: false
    },
    {
      role: 'Student Tutor (STEM)',
      org: 'Brigham Young University – Idaho · Rexburg, ID',
      date: 'Apr 2025 – Present',
      category: 'Teaching',
      bullets: [
        'Tutor undergraduate students in General Chemistry II, Introduction to Biology I & II, and Neurobiology, supporting both foundational and upper-division coursework.'
      ],
      placeholder: false
    },
    {
      role: 'Executive Assistant',
      org: 'The Church of Jesus Christ of Latter-day Saints · Lima, Peru',
      date: 'Apr 2023 – Nov 2023',
      category: 'Operations',
      bullets: [
        'Managed office administration, daily operations, inventory tracking, and supply orders serving hundreds of people.'
      ],
      placeholder: false
    },
    {
      role: 'Development Team Lead',
      org: 'The Church of Jesus Christ of Latter-day Saints · Lima, Peru',
      date: 'Feb 2022 – May 2023',
      category: 'Leadership',
      bullets: [
        'Led team development initiatives applying strategic data analysis and personnel training. [Verify exact date overlap with mission service.]'
      ],
      placeholder: false
    },
    {
      role: 'Administrative Assistant',
      org: 'Consultora Internacional MS · Lima, Peru (Remote)',
      date: 'Oct 2020 – May 2021',
      category: 'Administration',
      bullets: [
        'Organized and maintained daily and weekly schedules for attorneys, improving time management and workflow efficiency.'
      ],
      placeholder: false
    }
  ],

  projects: [
    {
      eyebrow: 'Technology & Innovation · In Development',
      title: 'BYUI Pre-Med Course Guide',
      description:
        'Developing an independent BYU-Idaho pre-med course guide and semester planner (in collaboration with Bro. Felts) featuring 53 courses, prerequisite transparency, Plan A vs. Plan B comparisons, and advisor-ready printouts.',
      tags: ['Pre-Med', '53 Courses', 'Advising'],
      linkLabel: 'View repo →',
      linkUrl: 'https://github.com/mgenedavid/BYUI-premed-guide',
      placeholder: false
    },
    {
      eyebrow: 'Technology & Innovation · Open-Access Hub',
      title: 'Margin Notes (STEM Tutoring & Study Hub)',
      description:
        'Developing a free educational site with study notes, flashcards, and original ACS-style practice quizzes across BIO 181, BIO 460 (Human Anatomy w/ Lab), CHEM 106, CHEM 352, and CHEM 481.',
      tags: ['Anatomy', 'Chemistry', 'Tutoring'],
      linkLabel: 'View repo →',
      linkUrl: 'https://github.com/mgenedavid/byui-science-study-hub',
      placeholder: false
    },
    {
      eyebrow: 'Creative Project · In Progress',
      title: 'Book Writing & Manuscript',
      description:
        'Independent book project currently in progress, working toward manuscript completion and potential publication in 2027. [ADD: Working title, theme, or brief teaser when ready to share.]',
      tags: ['Writing', '2027 Goal'],
      linkLabel: '',
      linkUrl: '',
      placeholder: true
    }
  ],

  service: [
    {
      eyebrow: 'Humanitarian & Community Service',
      title: 'Depot Manager · Rexburg Free Clinic',
      description:
        'Jan 2026 – Apr 2026 (4 months) · Food bank / depot management supporting disaster relief and local humanitarian operations. [Verify preferred organization name: Rexburg Free Clinic vs. food bank.]',
      placeholder: false
    },
    {
      eyebrow: 'Social Services · 1 yr 11 mos',
      title: 'Full-Time Missionary',
      description:
        'The Church of Jesus Christ of Latter-day Saints (Jul 2021 – May 2023) · Nearly two years of full-time community outreach, service, and cross-cultural teamwork in Lima, Peru.',
      placeholder: false
    }
  ],

  roadmap2027: [
    { category: 'Education', item: 'Specialized neuroimaging course (10-student cohort)' },
    { category: 'Research', item: 'Biochemistry research' },
    { category: 'Certifications', item: 'EMT certification (pending exam)' },
    { category: 'Clinical', item: 'Potential EMT clinical experience' },
    { category: 'Medical School Prep', item: 'MCAT preparation and examination' },
    { category: 'Tech & Teaching', item: 'Full launch of STEM tutoring & BYU-I pre-med websites' },
    { category: 'Volunteering', item: 'Supporting individuals experiencing depression and anxiety' },
    { category: 'Creative Projects', item: 'Manuscript completion and potential publication' }
  ],

  contactHeading: 'Open to physician shadowing, research collaborations, and mentorship.',
  contactNote:
    'If you are a physician, researcher, or fellow student who would like to connect, feel free to reach out through LinkedIn or GitHub.'
};
