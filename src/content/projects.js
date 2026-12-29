// Featured projects. A project whose parts each have a `shot` shows them as a tour of real screens.
// `demo` names an animated recreation in src/demos, for a project without screenshots.
// `color` is the project's own colour everywhere on the site.
// `layout: 'wide'` runs the screens across the whole page.
export const projects = [
  {
    id: 'bibliothek',
    title: 'Bibliothek',
    kind: 'Mobile marketplace, 2026',
    color: 'var(--bibliothek)',
    layout: 'wide',
    caption: 'Real screens from the working app.',
    logo: { src: '/assets/images/projects/bibliothek-logo.webp', alt: 'Bibliothek logo' },
    problem: 'Buying a used book online often means hoping it is in the condition the seller claims.',
    solution: 'Every listing shows the actual copy, its condition and any damage. Nothing is sold until the seller accepts a request, and buyer and seller can talk it over first.',
    summary: 'Bibliothek lets readers buy, sell and rent second-hand books, with real photos and honest condition notes on every listing.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL'],
    detail: 'The database checks every change. Row level security decides who can see or edit each record, so the app itself never has to be trusted.',
    credit: 'Designed and developed by me, with an onboarding screen contributed by a collaborator.',
    repo: 'https://github.com/ManasiKonde/bibliothek',
    parts: [
      { label: 'Browse', text: 'Search by title, filter by condition and sort by price. Sold books are faded and marked.', shot: { src: '/assets/images/projects/bibliothek-browse.webp', width: 612, height: 1230, alt: 'Bibliothek home screen with a search bar, condition filters and four books, one of them marked as sold' } },
      { label: 'Listing', text: 'Photos of the actual copy, its condition, any highlights or annotations, and a note from the seller.', shot: { src: '/assets/images/projects/bibliothek-listing.webp', width: 612, height: 1230, alt: 'Listing for Fourth Wing with a photo of the book, condition Very Good, notes for highlights and annotations, and a Request to buy button' } },
      { label: 'Request', text: 'A buyer asks first. When the seller accepts, the book leaves the market and other requests for it are declined.', shot: { src: '/assets/images/projects/bibliothek-request.webp', width: 612, height: 1230, alt: 'Order details with a dialog asking the seller to accept a purchase request' } },
      { label: 'Sell', text: 'Choose a condition, tap any damage that applies and add up to five photos.', shot: { src: '/assets/images/projects/bibliothek-sell.webp', width: 612, height: 1230, alt: 'Form for listing a book, with Highlights and Annotations selected and four photos added' } },
      { label: 'Rent', text: 'Due date, rules, deposit and penalties are agreed up front and stay visible for the whole rental.', shot: { src: '/assets/images/projects/bibliothek-rent.webp', width: 612, height: 1230, alt: 'Rental details showing the due date, six rules for care of the book, penalties, fee and deposit' } },
      { label: 'Messages', text: 'One conversation per person for each book, with unread counts.', shot: { src: '/assets/images/projects/bibliothek-messages.webp', width: 612, height: 1230, alt: 'Inbox with three conversations, each shown with the cover of its book' } },
      { label: 'Returns', text: 'Within seven days of delivery a buyer can ask to return a book and say why. The seller approves or rejects it.', shot: { src: '/assets/images/projects/bibliothek-returns.webp', width: 612, height: 1230, alt: 'My Orders screen with a form asking why the buyer wants to return Never Lie' } },
    ],
  },
  {
    id: 'retinopathy',
    title: 'Diabetic Retinopathy Detection',
    kind: 'Android application, 2025',
    color: 'var(--retinopathy)',
    caption: 'Real screens from the working app. The map above the clinic list is cropped.',
    problem: 'Diabetic retinopathy can damage sight before a person notices anything wrong, so early screening matters.',
    solution: 'One app takes a retinal image and five answers about symptoms, then helps a person find an eye clinic nearby.',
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
    solution: 'Clients browse portfolios, ask for a date and settle the details in a chat, all in one place.',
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
