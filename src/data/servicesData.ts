export interface CoreServiceSummary {
  id: string;
  title: string;
  subtitle: string;
  targetGuidanceId: string;
}

export interface SpecialGuidanceCategory {
  id: string;
  number: string;
  title: string;
  summary: string;
  items: string[];
}

export const CORE_SERVICES: CoreServiceSummary[] = [
  {
    id: 'visa-consultancy',
    title: 'Visa Consultancy & Processing',
    subtitle: 'Tourist, Visit, Business, Medical & Family Visa',
    targetGuidanceId: 'visa-processing',
  },
  {
    id: 'work-permit',
    title: 'Work Permit & Overseas Employment',
    subtitle: 'Job Consultancy, Employer & Work Permit Assistance',
    targetGuidanceId: 'work-permit-consultancy',
  },
  {
    id: 'study-abroad',
    title: 'Study Abroad Consultancy',
    subtitle: 'Admission, Scholarship & Student Visa',
    targetGuidanceId: 'student-visa',
  },
  {
    id: 'immigration-residency',
    title: 'Immigration & Residency',
    subtitle: 'PR, Residence Permit & Family Immigration',
    targetGuidanceId: 'immigration-residency',
  },
  {
    id: 'documentation-support',
    title: 'Documentation & Application Support',
    subtitle: 'Document Preparation, Verification & Appointment',
    targetGuidanceId: 'documentation-services',
  },
  {
    id: 'travel-post-visa',
    title: 'Travel & Post-Visa Support',
    subtitle: 'Flight, Accommodation & Pre-Departure Assistance',
    targetGuidanceId: 'travel-support',
  },
];

export const SPECIAL_GUIDANCE_CATEGORIES: SpecialGuidanceCategory[] = [
  {
    id: 'visa-consultation',
    number: '01',
    title: 'Visa Consultation Services',
    summary:
      'One-on-one profile review, country selection, and strategic visa planning tailored to your background.',
    items: [
      'Visa Eligibility Assessment',
      'Country & Visa Category Selection',
      'Visa Profile Assessment',
      'Travel Purpose Consultation',
      'Visa Refusal Case Consultation',
      'Visa Strategy & Guidance',
      'Immigration Rules & Policy Guidance',
    ],
  },
  {
    id: 'visa-processing',
    number: '02',
    title: 'Visa Processing Services',
    summary:
      'Complete filing and case handling across work, tourist, business, student, medical, and family visa tracks.',
    items: [
      'Tourist Visa Processing',
      'Visit Visa Processing',
      'Business Visa Processing',
      'Work Visa Processing',
      'Student Visa Processing',
      'Medical Visa Processing',
      'Family Reunion Visa',
      'Dependent Visa Processing',
      'Transit Visa Processing',
      'Job Seeker Visa Guidance',
    ],
  },
  {
    id: 'documentation-services',
    number: '03',
    title: 'Documentation Services',
    summary:
      'Thorough preparation, verification, cover letters, SOP writing, and translation support for embassy compliance.',
    items: [
      'Passport & Document Assessment',
      'Visa Application Form Fill-up',
      'Document Preparation',
      'Document Verification',
      'Cover Letter Preparation',
      'Statement of Purpose (SOP) Writing',
      'Invitation Letter Assistance',
      'Sponsorship Document Preparation',
      'Bank Statement Assessment',
      'Employment Document Preparation',
      'Translation & Notarization Assistance',
    ],
  },
  {
    id: 'appointment-application',
    number: '04',
    title: 'Appointment & Application Services',
    summary:
      'Embassy and VFS slot booking, biometrics guidance, interview coaching, and live application tracking.',
    items: [
      'Embassy Appointment Booking',
      'VFS / Visa Centre Appointment',
      'Online Visa Application',
      'Application Submission Assistance',
      'Biometric Appointment Guidance',
      'Embassy Interview Preparation',
      'Application Tracking',
      'Additional Document Submission Assistance',
    ],
  },
  {
    id: 'work-permit-consultancy',
    number: '05',
    title: 'Work Permit & Overseas Employment Consultancy',
    summary:
      'Dedicated overseas manpower guidance, employer verification, contract review, and labour approval support.',
    items: [
      'Overseas Job Consultancy',
      'Employer Verification Assistance',
      'Job Offer Assessment',
      'Work Permit Application Assistance',
      'Employment Contract Assessment',
      'Labour Approval Guidance',
      'Recruitment Documentation Assistance',
      'Pre-Departure Consultation',
    ],
  },
  {
    id: 'student-visa',
    number: '06',
    title: 'Student Visa & Education Consultancy',
    summary:
      'Admissions, scholarships, tuition guidance, financial sponsorship checks, and student visa filing.',
    items: [
      'University & College Selection',
      'Course Selection Guidance',
      'Admission Application Assistance',
      'Admission Offer Letter Assistance',
      'Tuition Fee Payment Guidance',
      'Scholarship Information',
      'Student Visa Application',
      'Financial Sponsorship Guidance',
      'Student Accommodation Guidance',
      'Pre-Departure Student Support',
    ],
  },
  {
    id: 'immigration-residency',
    number: '07',
    title: 'Immigration & Residency Consultancy',
    summary:
      'Permanent Residency (PR), Temporary Residence Permits (TRC), renewals, and family settlement advisory.',
    items: [
      'Permanent Residency (PR) Guidance',
      'Temporary Residence Permit',
      'Residence Permit Renewal',
      'Family Sponsorship Guidance',
      'Spouse & Dependent Visa',
      'Immigration Eligibility Assessment',
      'Long-Term Settlement Guidance',
    ],
  },
  {
    id: 'travel-support',
    number: '08',
    title: 'Travel Support Services',
    summary:
      'Flight booking, hotel reservations, travel insurance, itinerary planning, and pre-departure orientation.',
    items: [
      'Flight Reservation Assistance',
      'Hotel Booking Assistance',
      'Travel Itinerary Preparation',
      'Travel Insurance Assistance',
      'Airport Transfer Arrangement',
      'Pre-Departure Briefing',
      'Travel Guidelines & Information',
    ],
  },
  {
    id: 'post-visa-support',
    number: '09',
    title: 'Post-Visa Support Services',
    summary:
      'Continued support after visa approval covering arrival guidance, airport pickup, local registration, and TRC.',
    items: [
      'Visa Information & Verification',
      'Travel Preparation',
      'Arrival Guidance',
      'Accommodation Assistance',
      'Airport Pickup Arrangement',
      'Local Registration Guidance',
      'Residence Permit Guidance',
      'Overseas Emergency Support Coordination',
    ],
  },
  {
    id: 'special-consultancy',
    number: '10',
    title: 'Special Consultancy Services',
    summary:
      'Expert case review for prior refusals, administrative appeals, document gaps, and complex compliance cases.',
    items: [
      'Visa Refusal Analysis',
      'Reapplication Guidance',
      'Visa Appeal / Administrative Review Guidance (যেখানে প্রযোজ্য)',
      'Previous Travel History Assessment',
      'Complex Visa Case Assessment',
      'Document Gap Analysis',
      'Immigration Compliance Guidance',
    ],
  },
];
