// The one list of things a leader can be given. The People screen draws its
// checkboxes from it and scripts/build-rules.mjs writes the database rules from
// it. After changing it: `npm run rules`, then publish database.rules.json.
//   paths  - database paths that ticking Edit lets someone change
//   notify - has a Notify checkbox (which app followers hear it)
//   href   - page that edits it; groups are edited on /leaders itself
export const SECTIONS = [
  { id: 'program', name: 'Sunday program', icon: '📖', href: '/admin', notify: true, audience: 'everyone who gets program notifications',
    paths: ['sundayProgram/introduction', 'sundayProgram/coverImage', 'sundayProgram/isTestimonyMeeting', 'sundayProgram/testimonyMessage', 'sundayProgram/lastUpdated',
      'sundayProgram/sections/banner', 'sundayProgram/sections/opening', 'sundayProgram/sections/sacrament', 'sundayProgram/sections/speakers', 'sundayProgram/sections/closing', 'siteSettings/coverUpload'] },
  { id: 'announcements', name: 'Announcements', icon: '📣', href: '/admin#announcements', notify: true, audience: 'everyone who gets event notifications', paths: ['sundayProgram/sections/announcements'] },
  { id: 'events', name: 'Events', icon: '📅', href: '/admin#events', notify: true, audience: 'everyone who gets event notifications', paths: ['events'] },
  { id: 'ym', name: 'Young Men', icon: '⛰️', group: true, notify: true, audience: 'people following Young Men', paths: ['groups/ym'] },
  { id: 'yw', name: 'Young Women', icon: '🌼', group: true, notify: true, audience: 'people following Young Women', paths: ['groups/yw'] },
  { id: 'rs', name: 'Relief Society', icon: '🤝', group: true, notify: true, audience: 'people following Relief Society', paths: ['groups/rs'] },
  { id: 'pr', name: 'Priesthood', icon: '🛠️', group: true, notify: true, audience: 'people following Priesthood', paths: ['groups/pr'] },
  { id: 'primary', name: 'Primary', icon: '🧒', href: '/teaching-admin', notify: true, audience: 'everyone who gets sub-request notifications', paths: ['teaching/classes', 'teaching/people', 'teaching/notes'] },
  { id: 'classrooms', name: 'Classrooms', icon: '🚪', href: '/classrooms-admin', paths: ['classrooms'] },
  { id: 'missionaries', name: 'Missionaries & military', icon: '✉️', href: '/admin#missionaries', paths: ['missionaries'] },
  { id: 'temple', name: 'Temple', icon: '🕊️', href: '/admin#temple', paths: ['temple'] },
  { id: 'camera', name: 'Chapel camera', icon: '🎥', href: '/camera', paths: ['siteSettings/cameraPresets'] },
];

// Database keys cannot hold dots, so ann.b@x.com is stored under "ann,b@x,com".
export const cleanEmail = (e) => String(e || '').trim().toLowerCase();
export const emailKey = (e) => cleanEmail(e).replaceAll('.', ',');
export const validEmail = (e) => /^[^\s@#$/[\],]+@[^\s@#$/[\],]+\.[^\s@#$/[\],.]+$/.test(cleanEmail(e));

export const canEdit = (access, id) => !!access && (access.admin === true || access.can?.[id]?.edit === true);
export const canNotify = (access, id) => !!access && !!SECTIONS.find((s) => s.id === id)?.notify && (access.admin === true || access.can?.[id]?.notify === true);
