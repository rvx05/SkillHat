const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

// Function to check if the user is logged in before allowing access.
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) return res.sendStatus(401); // No token? Unauthorized.

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403); // Bad token? Forbidden.
    req.user = user; // Save user info to request object
    next(); // Continue to the route
  });
};

// --- GET PROFILE (Conditional Fields) ---
router.get('/profile', authenticateToken, async (req, res) => {
  try {
    // 1. Fetch the user from DB
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      // Select fields we ALWAYS want
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        phone: true,
        bio: true,
        avatarUrl: true,
        isVerified: true,
        verificationStatus: true,
        certificationUrl: true
      }
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const responseData = {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      phone: user.phone,
      bio: user.bio,
      avatarUrl: user.avatarUrl,
    };

    if (user.role === 'WORKER') {
        responseData.isVerified = user.isVerified;
        responseData.verificationStatus = user.verificationStatus;
        responseData.certificationUrl = user.certificationUrl;
    }

    res.json(responseData);

  } catch (error) {
    console.error("Profile Fetch Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// Profile route to update user info
router.put('/profile', authenticateToken, async (req, res) => {
  const { fullName, email, phone, bio, avatarUrl } = req.body;

  try {
    const updateData = {};
    if (fullName) updateData.fullName = fullName;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (bio) updateData.bio = bio;
    if (avatarUrl) updateData.avatarUrl = avatarUrl;

    const updatedUser = await prisma.user.update({
      where: { id: req.user.userId },
      data: updateData,
      select: {
        id: true,
        email: true,
        fullName: true,
        role: true,
        phone: true,
        bio: true,
        avatarUrl: true
      }
    });

    res.json({ 
      message: "Profile updated successfully!", 
      user: updatedUser 
    });

  } catch (error) {
    console.error("Profile Update Error:", error);

    // Handle specific Prisma errors (e.g., unique constraint on email)
    if (error.code === 'P2002') {
      return res.status(400).json({ message: "Email already taken" });
    }
    
    res.status(500).json({ message: "Update failed" });
  }
});

router.post('/verify', authenticateToken, async (req, res) => {
  try {
    const { certificationUrl } = req.body;

    if (req.user.role !== 'WORKER') {
      return res.status(403).json({ 
        message: "Access Denied: Only Workers can submit verification documents." 
      });
    }

    if (!certificationUrl) {
      return res.status(400).json({ message: "Certification URL is required" });
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.userId },
      data: {
        certificationUrl: certificationUrl,
        verificationStatus: 'PENDING'
      }
    });

    res.json({ 
      message: "Verification submitted successfully. An admin will review shortly.",
      status: updatedUser.verificationStatus
    });

  } catch (error) {
    console.error("Verification Error:", error);
    res.status(500).json({ message: "Server error during verification submission" });
  }
});

router.delete('/profile', authenticateToken, async (req, res) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ message: 'Password is required to delete account' });
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        password: true
      }
    });

    if (!existingUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const isPasswordValid = await bcrypt.compare(password, existingUser.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    await prisma.user.delete({
      where: { id: req.user.userId }
    });

    return res.status(200).json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Account Deletion Error:', error);
    return res.status(500).json({ message: 'Failed to delete account' });
  }
});

module.exports = router;
