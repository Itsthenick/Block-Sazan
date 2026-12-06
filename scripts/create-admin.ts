/* npm run admin:create -- <username> <password>  — creates an admin or resets its password */
import bcrypt from 'bcryptjs';
import { db } from '../src/lib/db';

const [username, password] = process.argv.slice(2);
if (!username || !password || password.length < 6) {
  console.error('Usage: npm run admin:create -- <username> <password (min 6 chars)>');
  process.exit(1);
}

db.prepare(
  `INSERT INTO admins (username, password) VALUES (?, ?)
   ON CONFLICT(username) DO UPDATE SET password = excluded.password`
).run(username, bcrypt.hashSync(password, 10));

console.log(`Admin '${username}' is ready.`);
