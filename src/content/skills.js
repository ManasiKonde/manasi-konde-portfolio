// Skills by group. `used` lists where each one was used.
// `used` names must match an entry in `places`.
export const places = ['Bibliothek', 'Diabetic Retinopathy', 'Photographers Hub', 'Fantasy Cricket', 'Zensar', 'Q-Spiders'];

export const skills = [
  { group: 'Programming', items: [
    { name: 'C++' }, { name: 'Java', used: ['Diabetic Retinopathy', 'Q-Spiders'] }, { name: 'JavaScript' }, { name: 'Python', note: 'basic', used: ['Fantasy Cricket'] }, { name: 'SQL', used: ['Bibliothek'] }, { name: 'TypeScript', used: ['Bibliothek'] } ] },
  { group: 'Frontend and backend', items: [
    { name: 'Firebase', used: ['Diabetic Retinopathy', 'Photographers Hub'] }, { name: 'HTML and CSS' }, { name: 'MySQL', used: ['Fantasy Cricket'] }, { name: 'PHP' }, { name: 'React' }, { name: 'React Native', used: ['Bibliothek'] }, { name: 'REST APIs' }, { name: 'Supabase', used: ['Bibliothek'] } ] },
  { group: 'AI and computer vision', items: [
    { name: 'AI data evaluation', used: ['Zensar'] }, { name: 'Computer vision workflows', used: ['Zensar'] }, { name: 'Image annotation', used: ['Zensar'] }, { name: 'MediaPipe' }, { name: 'OpenCV' }, { name: 'Pandas' } ] },
  { group: 'Software testing', items: [
    { name: 'Bug life cycle' }, { name: 'Functional testing' }, { name: 'Integration testing' }, { name: 'Requirement analysis' }, { name: 'SDLC and STLC' }, { name: 'System testing' }, { name: 'Test case design' }, { name: 'UI testing' } ] },
  { group: 'Tools', items: [
    { name: 'Android Studio', used: ['Diabetic Retinopathy', 'Photographers Hub'] }, { name: 'GitHub' }, { name: 'Humanloop', used: ['Zensar'] }, { name: 'Jira' }, { name: 'PyCharm' }, { name: 'SuperAnnotate', used: ['Zensar'] }, { name: 'VS Code' } ] },
];
