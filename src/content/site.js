// Personal details, hero, about, experience and contact copy.

export const site = {
  name: 'Manasi Konde',
  location: 'Pune, India',
  email: 'manasi.194023@gmail.com',
  github: 'https://github.com/ManasiKonde',
  linkedin: 'https://www.linkedin.com/in/manasi-konde-661294246',
  // The public copy. It leaves out the phone number.
  resume: { href: '/assets/resume/Manasi_Konde_Resume.pdf', name: 'Manasi_Konde_Resume.pdf' },
};

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'reading', label: 'Reading' },
  { id: 'contact', label: 'Contact' },
];

export const hero = {
  headline: ['I look closely,', 'then I build.'],
  intro:
    'I’m Manasi Konde, a Computer Engineering graduate in Pune. I develop mobile and web apps, have annotated and quality-checked data for AI and computer vision, and know the fundamentals of software testing.',
};

// Text wrapped in [square brackets|note-id] is highlighted in the colour of that note.
export const about = {
  statement:
    'I’m a [Computer Engineering graduate|degree] who likes to make things: Android apps, a desktop game, a full marketplace. At Zensar I worked on the other side of AI, [annotating and evaluating|data] the visual data that models learn from. It taught me to be exact about what I see, and [to test|testing] what I think I know.',
  notes: [
    { id: 'degree', title: 'Education', color: 'var(--sage)', text: 'B.E. from MMIT Pune, Savitribai Phule Pune University, with a CGPA of 8.40. A diploma in the same field came first.' },
    { id: 'data', title: 'AI data', color: 'var(--lavender)', text: 'Seven months of annotation, scene understanding and dataset evaluation, using SuperAnnotate and Humanloop.' },
    { id: 'testing', title: 'Testing', color: 'var(--coral)', text: 'I have a grounding in functional, integration, system and UI testing, and I’m still building on it.' },
  ],
};

export const experience = {
  role: 'Prompt Engineer',
  company: 'Zensar',
  place: 'Zensar Technologies, Pune',
  period: 'May to December 2026',
  line: 'Before a model can see, a person has to look, decide, and look again.',
  duties: [
    { title: 'Autonomous Vehicle', text: 'Annotated road scenes: vehicles, pedestrians, lane markings, traffic signs and the surroundings. Evaluated how the vehicle itself was driven, and flagged illegal, unsafe or aggressive driving.' },
    { title: 'Human Dense Egocentric', text: 'Analysed video and annotated human actions, activities and interactions in context. Flagged illegal, inappropriate and privacy-sensitive content, following project guidelines.' },
    { title: 'Evaluation', text: 'Evaluated datasets and AI data, looking for errors and gaps before they reached training.' },
    { title: 'Quality', text: 'Reviewed annotations for accuracy and for consistency from one item to the next.' },
  ],
  tools: 'SuperAnnotate and Humanloop',
  note: 'The client is confidential, so it is not named here.',
};

export const beyond = {
  title: 'Beyond the Code',
  lead: 'I’m a reader, through and through.',
  text: 'Reading and careful work ask for the same thing: slow down, and notice what is actually on the page. Books found their way into my projects too. Bibliothek is a marketplace for buying, selling and renting second-hand ones.',
};

export const contact = {
  title: 'Need a careful eye? Let’s talk.',
  text: 'I’d be glad to hear about software, testing and AI data roles, or simply to compare notes on a good book.',
};
