// Education and training. Zensar is `experience` in site.js.
export const education = [
  { id: 'engineering', when: '2022–2025', title: 'Bachelor of Engineering', short: 'B.E.', place: 'MMIT Pune, Savitribai Phule Pune University', text: 'Computer Engineering, with a CGPA of 8.40.', start: 2022, end: 2025 },
  { id: 'diploma', when: '2019–2022', title: 'Diploma', place: 'Cusrow Wadia Institute of Technology, Pune', text: 'Computer Engineering, completed with 89%.', start: 2019, end: 2022 },
];

export const training = [
  { id: 'qspiders', when: 'Ongoing', title: 'Q-Spiders', place: 'Hadapsar, Pune', text: 'Java Full Stack training: Java, SQL, web fundamentals, REST APIs and manual testing.' },
  { id: 'internshala', when: '2019–2020', title: 'Internshala', place: 'Python training', text: 'Core Python, MySQL and Qt 5, finishing with a desktop game.', start: 2019, end: 2020 },
];

// The timeline above the details. Years only: a project sits in the year it was made.
export const timeline = {
  from: 2019,
  to: 2027,
  lanes: [
    { label: 'Education', kind: 'education', items: [{ label: 'Diploma', start: 2019, end: 2022 }, { label: 'Engineering', start: 2022, end: 2025 }] },
    { label: 'Training', kind: 'training', items: [{ label: 'Python', start: 2019, end: 2020 }] },
    { label: 'Projects', kind: 'projects', items: [{ label: 'Photographers Hub', start: 2022, end: 2023 }, { label: 'Retinopathy', start: 2025, end: 2026 }, { label: 'Bibliothek', start: 2026, end: 2027 }] },
    { label: 'Work', kind: 'work', items: [{ label: 'Zensar', start: 2026 + 4 / 12, end: 2027 }] },
  ],
};
