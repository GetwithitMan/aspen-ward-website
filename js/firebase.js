// Firebase SDK connection, for pages that need live updates or writes.
// Read-only pages should use js/db-read.js instead - it avoids the SDK bundle.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.7.3/firebase-app.js';
import { getDatabase, connectDatabaseEmulator } from 'https://www.gstatic.com/firebasejs/11.7.3/firebase-database.js';
import { firebaseConfig } from '/js/config.js';

export { firebaseConfig };
export const firebaseApp = initializeApp(firebaseConfig);
export const db = getDatabase(firebaseApp);

// Testing only: on localhost, localStorage.emulator = '1' uses the local
// Firebase emulators so nothing touches the ward's real data.
export const usingEmulator = ['localhost', '127.0.0.1'].includes(location.hostname) && localStorage.getItem('emulator') === '1';
if (usingEmulator) connectDatabaseEmulator(db, '127.0.0.1', 9000);
