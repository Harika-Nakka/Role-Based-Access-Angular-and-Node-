const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');

const app = express();


const jwt = require('jsonwebtoken');

const JWT_SECRET = 'my_secret_key'; // keep this private


// JWT Authentication Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};


app.use(cors());
app.use(express.json());


// Check if email exists
app.get('/check-email/:email', (req, res) => {
  const email = req.params.email;

  const sql = 'SELECT id FROM users WHERE email = ?';

  db.query(sql, [email], (err, result) => {
    if (err) {
      return res.status(500).json({ exists: false });
    }

    res.json({
      exists: result.length > 0
    });
  });
});

// Check if mobile exists
app.get('/check-mobile/:mobile', (req, res) => {
  const mobile = req.params.mobile;

  const sql = 'SELECT id FROM users WHERE mobile = ?';

  db.query(sql, [mobile], (err, result) => {
    if (err) {
      return res.status(500).json({ exists: false });
    }

    res.json({
      exists: result.length > 0
    });
  });
});

// Register new user
app.post('/register', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO users (name, email, mobile, password)
      VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [name, email, mobile, hashedPassword], (err) => {
      if (err) {
        console.error('REGISTER ERROR:', err); // ✅ IMPORTANT

        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({
            message: 'Email or mobile already exists'
          });
        }

        return res.status(400).json({
          message: err.sqlMessage || 'Registration failed'
        });
      }

      res.json({
        success: true,
        message: 'User registered successfully'
      });
    });
  } catch (error) {
    console.error('SERVER ERROR:', error);
    res.status(500).json({ message: 'Server error' });
  }
});


app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, result) => {
    if (err || result.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // CREATE JWT TOKEN
    const token = jwt.sign(
      { userId: user.id, email: user.email ,role: user.role}, // payload
      JWT_SECRET,
      { expiresIn: '1h' }
    );

    res.json({
      success: true,
      token,
      role:user.role,
      userId: user.id
    });
  });
});

// Get all users (for admin dashboard)
app.get('/users', (req, res) => {
  const sql = `
    SELECT id, name, email, mobile, role
    FROM users
  `;

  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch users' });
    }

    res.json(results);
  });
});

// Update user role (admin only)
app.put('/users/:id/role', (req, res) => {
  const { role } = req.body;
  const userId = req.params.id;

  if (!['ADMIN', 'USER'].includes(role)) {
    return res.status(400).json({ message: 'Invalid role' });
  }

  const sql = 'UPDATE users SET role = ? WHERE id = ?';

  db.query(sql, [role, userId], (err) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to update role' });
    }

    res.json({ message: 'Role updated successfully' });
  });
});

//add new user (admin only)
app.post('/users', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = `
    INSERT INTO users (name, email, mobile, password, role)
    VALUES (?, ?, ?, ?, 'USER')
  `;

  db.query(sql, [name, email, mobile, hashedPassword], (err) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to create user' });
    }
    res.json({ message: 'User added successfully' });
  });
});

// Delete user (admin only)
app.delete('/users/:id', (req, res) => {
  const userIdToDelete = req.params.id;

  const sql = 'DELETE FROM users WHERE id = ?';

  db.query(sql, [userIdToDelete], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to delete user' });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ message: 'User deleted successfully' });
  });
});


// Get current user profile (for profile page)
app.get('/users/me', authenticateToken, (req, res) => {
  const userId = req.user.userId; // from JWT middleware

  const sql = `
    SELECT id, name, email, mobile, role
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to load profile' });
    }

    res.json(result[0]);
  });
});

// Update current user profile (for profile page)
app.put('/users/me', authenticateToken, (req, res) => {
  const userId = req.user.userId;
  const { name, email, mobile } = req.body;

  const sql = `
    UPDATE users
    SET name = ?, email = ?, mobile = ?
    WHERE id = ?
  `;

  db.query(sql, [name, email, mobile, userId], (err, result) => {
    if (err) {
      console.error('PROFILE UPDATE ERROR:', err);

      // ✅ IMPORTANT: Handle duplicate constraints
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(400).json({
          message: 'Email or mobile already exists'
        });
      }

      return res.status(500).json({
        message: 'Profile update failed'
      });
    }

    // ✅ Even if data didn't change, treat as success
    return res.json({
      message: 'Profile updated successfully'
    });
  });
});

// Get user details by ID (for profile page)-to edit users by admin and to show user details in profile page
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;

  const sql = `
    SELECT id, name, email, mobile
    FROM users
    WHERE id = ?
  `;

  db.query(sql, [userId], (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to fetch user' });
    }

    if (result.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result[0]);
  });
});


// Update user details (admin only)
app.put('/users/:id', (req, res) => {
  const userId = req.params.id;
  const { name, email, mobile } = req.body;

  const sql = `
    UPDATE users
    SET name = ?, email = ?, mobile = ?
    WHERE id = ?
  `;

  db.query(sql, [name, email, mobile, userId], (err) => {
    if (err) {
      return res.status(500).json({ message: 'Failed to update user' });
    }

    res.json({ message: 'User updated successfully' });
  });
});


  //start server
app.listen(3000, () => {
  console.log('Server running on port 3000'); 
});
