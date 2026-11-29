// Used by About's timeline and its Experience/Education detail sections —
// editing here updates all of them. Dates are left as placeholders where the
// exact date isn't set yet; nothing here is an invented achievement.
//
// `sortDate` (ISO year-month) is a plain sort key, not shown anywhere — it's
// what lets the combined timeline in ExperienceTimeline order education and
// experience entries chronologically instead of grouping by type.

export const experience = [
  {
    id: 'tallinn-university-cultural-heritage',
    title: 'Interactive Environments for Virtualization of Cultural Heritage',
    role: 'Tallinn University',
    dates: 'Nov 2025 – Dec 2025',
    sortDate: '2025-11',
    responsibilities: [
      'Measuring user interaction through eye-tracking theory and facial expression analysis',
      'Analyzing user behavior to optimize interaction logic and usability',
      'Designing interactive environments that enable real-time engagement, learning, and participation',
    ],
    achievements: [],
  },
  {
    id: 'air-balloon-internship',
    title: 'Air Balloon Digital Studio',
    role: 'Summer Intern',
    dates: 'May 2026 - July 2026',
    sortDate: '2026-05',
    responsibilities: [
      'Conducted competitor analysis',
      'Created wireframes',
    ],
    achievements: [],
  },
  {
    id: 'environmental-vr-workshop',
    title: 'Workshop: Co-designing VR Scenarios for Environmental Issues',
    role: 'Workshop participant',
    dates: '10 October 2026',
    sortDate: '2026-10',
    responsibilities: [
      'Worked with my team to review a VR scenario about forest fires and proposed changes to make the characters more believable and the experience more immersive.',
      'Co-created a revised storyboard with AI-assisted visuals, proposing sound cues and a rewind scene to show how a character could have acted differently.',
    ],
    achievements: [],
  },
]

export const education = [
  {
    id: 'bachelors-degree',
    degree: "Bachelor's Degree in Communications and Internet Studies",
    institution: 'Cyprus University of Technology',
    dates: 'September 2023 – Present',
    sortDate: '2023-09',
    courses: ['Human-Centered Design', 'Human-Computer Interaction', 'Design for Social Change'],
  },

  {
    id: 'highschool-degree',
    degree: "High School Diploma in Graphic Design",
    institution: 'Paphos Technical and Vocation School of Education and Training',
    dates: 'September 2020 – May 2023',
    sortDate: '2020-09',
  },
]
