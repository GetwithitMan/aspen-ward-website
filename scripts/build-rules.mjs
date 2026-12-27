// Writes database.rules.json from js/sections.js. Run: npm run rules
import { writeFileSync } from 'node:fs';
import { SECTIONS } from '../js/sections.js';

const KEY = "auth.token.email.toLowerCase().replace('.', ',')";
const ME = `root.child('access').child(${KEY})`;
// A verified email is required: anyone can open an account with any address.
const SIGNED_IN = 'auth != null && auth.token.email_verified === true';
const ADMIN = `${SIGNED_IN} && ${ME}.child('admin').val() === true`;
const may = (id) => `${SIGNED_IN} && (${ME}.child('admin').val() === true || ${ME}.child('can/${id}/edit').val() === true)`;

const rules = {};
const at = (path) => path.split('/').reduce((node, key) => (node[key] ??= {}), rules);

// Public to read, as before.
for (const p of ['sundayProgram', 'events', 'missionaries', 'classrooms', 'siteSettings', 'temple', 'teaching', 'groups']) at(p)['.read'] = true;
for (const s of SECTIONS) for (const p of s.paths) at(p)['.write'] = may(s.id);
at('siteSettings/showClassroomsNav')['.write'] = ADMIN;
// Teachers and outside subs sign up without a leader login, so this stays open.
at('teaching/sundays')['.write'] = true;

// Phones buzz only for posts with `notify` and activities with `remind`, so those
// two fields need the Notify box. Others may still edit around them.
for (const s of SECTIONS.filter((x) => x.group)) {
  const loud = `${SIGNED_IN} && (${ME}.child('admin').val() === true || ${ME}.child('can/${s.id}/notify').val() === true)`;
  const node = at(`groups/${s.id}`);
  const guard = { '.validate': `newData.isBoolean() && (newData.val() === false || newData.val() === data.val() || (${loud}))` };
  node.news = { $id: { notify: guard } };
  node.activities = { $id: { notify: guard, remind: { $when: guard } } };
}

const flag = { '.validate': 'newData.isBoolean()' };
rules.access = {
  '.read': ADMIN,
  $key: {
    '.read': `${SIGNED_IN} && $key === ${KEY}`,
    // Admins only, and never your own admin box: that would lock everyone out.
    '.write': `${ADMIN} && ($key !== ${KEY} || newData.child('admin').val() === true)`,
    '.validate': "newData.hasChildren(['name', 'email']) && newData.child('email').val().toLowerCase().replace('.', ',') === $key",
    name: { '.validate': 'newData.isString() && newData.val().length > 0 && newData.val().length <= 80' },
    email: { '.validate': 'newData.isString() && newData.val().length <= 200' },
    admin: flag,
    can: { $section: { edit: flag, notify: flag, $other: { '.validate': false } } },
    $other: { '.validate': false },
  },
};

writeFileSync(new URL('../database.rules.json', import.meta.url), JSON.stringify({ rules }, null, 2) + '\n');
