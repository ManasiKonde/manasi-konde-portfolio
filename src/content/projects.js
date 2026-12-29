// Featured projects. `demo` names an animated recreation in src/demos.
// A project whose parts each have a `shot` shows those real screenshots instead.
// `color` is the project's own colour everywhere on the site.
export const projects = [
  {
    id: 'bibliothek',
    title: 'Bibliothek',
    kind: 'Mobile marketplace, 2026',
    color: 'var(--bibliothek)',
    demo: 'bibliothek',
    caption: 'Recreated from the app’s own screens, with sample listings.',
    logo: { src: '/assets/images/projects/bibliothek-logo.webp', alt: 'Bibliothek logo' },
    problem: 'Buying a used book online often means hoping it is in the condition the seller claims.',
    summary: 'Bibliothek lets readers buy, sell and rent second-hand books, with real photos and honest condition notes on every listing.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Razorpay'],
    credit: 'Designed and developed by me, with an onboarding screen contributed by a collaborator.',
    repo: 'https://github.com/ManasiKonde/bibliothek',
    parts: [
      { label: 'Listings', text: 'Sellers add photos, price, condition and damage flags. Buyers search, filter by condition and sort by price.' },
      { label: 'Rentals', text: 'A fee and a security deposit, with extensions, photographed returns, late and damage fees, and deposit refunds.' },
      { label: 'Messages', text: 'Buyers and sellers talk in a separate conversation for each book, with unread counts and an inbox.' },
      { label: 'Payments', text: 'Supabase Edge Functions create and verify each Razorpay payment on the server, not on the phone.' },
      { label: 'Data rules', text: 'A PostgreSQL schema with Row Level Security, so access is decided in the database itself.' },
    ],
  },
  {
    id: 'retinopathy',
    title: 'Diabetic Retinopathy Detection',
    kind: 'Android application, 2025',
    color: 'var(--retinopathy)',
    caption: 'Real screens from the working app. The map above the clinic list is cropped.',
    problem: 'Diabetic retinopathy can damage sight before a person notices anything wrong, so early screening matters.',
    summary: 'A retina analysis app that brings together an image classification model, a symptom questionnaire and a way to find a specialist.',
    stack: ['Java', 'XML', 'Firebase Auth', 'Realtime Database', 'TensorFlow Lite', 'Gemini'],
    credit: 'A team project. My part was training the CNN and building XML interfaces.',
    status: 'The public repository does not include the trained model, and image analysis is switched off in that version. This is a student project, not a medical device.',
    repo: 'https://github.com/ManasiKonde/diabetic-retinopathy-detection',
    parts: [
      { label: 'Image model', text: 'A convolutional neural network classifies a chosen retinal image through TensorFlow Lite.', shot: { src: '/assets/images/projects/retina-image-input.webp', width: 576, height: 1158, alt: 'Retina Analysis App form with a retinal photograph selected above the health questionnaire' } },
      { label: 'Questionnaire', text: 'Five questions on blurred vision, floaters, night sight, eye strain, and diabetes or blood pressure.', shot: { src: '/assets/images/projects/retina-questionnaire.webp', width: 576, height: 1158, alt: 'Five yes or no questions about eye symptoms, with an Analyze Retina button' } },
      { label: 'Assistant', text: 'A chat screen built on Gemini that answers general questions about eye health.', shot: { src: '/assets/images/projects/retina-assistant.webp', width: 576, height: 1200, alt: 'Assistant screen answering a typed question about a low sugar diet' } },
      { label: 'Specialists', text: 'A map and list of eye clinics nearby, with ratings and addresses.', shot: { src: '/assets/images/projects/retina-specialists.webp', width: 576, height: 654, alt: 'List of eye clinics in Pune with ratings and addresses' } },
    ],
  },
  {
    id: 'photographers-hub',
    title: 'Photographers Hub',
    kind: 'Android application, 2022',
    color: 'var(--photographers-hub)',
    demo: 'photographers-hub',
    caption: 'Recreated from the app’s own screens, with sample details.',
    logo: { src: '/assets/images/projects/photographers-hub-logo.webp', alt: 'Photographers Hub logo' },
    problem: 'Freelance photographers need to be found, and clients need to know who is free on the day that matters.',
    summary: 'An app where photographers show their work and clients hire them, from first look to confirmed date.',
    stack: ['Kotlin', 'XML', 'Firebase', 'Room', 'Razorpay', 'UPI'],
    credit: 'A collaborative project. I worked on authentication, media uploads, real-time updates and profile management. The repository is hosted by shutterscripter.',
    repo: 'https://github.com/shutterscripter/Photographers-Hub',
    parts: [
      { label: 'Portfolios', text: 'Photographers upload recent work and build a profile. Clients browse and bookmark them.' },
      { label: 'Availability', text: 'A client requests a date, and the photographer confirms whether they are free.' },
      { label: 'Chat', text: 'Both sides can settle the details inside the app, in real time.' },
      { label: 'Payment', text: 'Confirmed dates can be paid for through the app’s payment flow.' },
    ],
  },
];

export const alsoMade = [
  { title: 'Fantasy Cricket', text: 'A desktop game for creating teams, simulating matches and viewing scores. Python, Qt 5 and MySQL.' },
  { title: 'GenAI Hackathon, Devfolio', text: 'Third place, for AI-driven solutions built against the clock.' },
];
