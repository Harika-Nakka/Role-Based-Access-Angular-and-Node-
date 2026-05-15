const mysql = require('mysql2/promise');
const bcrypt = require('bcrypt');

async function updatePassword() {
  const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'auth_app'
  });

  const hash = '$2b$10$g2DCi/sBcibdt4.SqIVRR.tH7htFIsmBzf6AmQNW51EmuriXvy062';
  
  await connection.execute(
    'UPDATE users SET password = ? WHERE email = ?',
    [hash, 'Admin@company.com']
  );

  console.log('Password updated successfully');
  await connection.end();
}

updatePassword().catch(console.error);