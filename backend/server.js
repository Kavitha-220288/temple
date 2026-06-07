const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const TEMPLES_FILE = path.join(__dirname, 'database', 'temples.json');
const SUBMISSIONS_FILE = path.join(__dirname, 'database', 'submissions.json');

// Helper to read data safely
function readJSONFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      // Create empty file if not exists
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, JSON.stringify([]));
      return [];
    }
    const data = fs.readFileSync(filePath, 'utf8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    return [];
  }
}

// Helper to write data safely
function writeJSONFile(filePath, data) {
  try {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing to ${filePath}:`, error);
    return false;
  }
}

// --- API ROUTES ---

// 1. GET /api/temples - Return all approved temples (seeded + approved user submissions)
app.get('/api/temples', (req, res) => {
  const seededTemples = readJSONFile(TEMPLES_FILE);
  const submissions = readJSONFile(SUBMISSIONS_FILE);
  
  // Filter approved user submissions and format them as temples
  const approvedSubmissions = submissions
    .filter(sub => sub.approved)
    .map(sub => ({
      id: `contributed-${sub.id}`,
      name: sub.name,
      state: sub.state,
      city: sub.city,
      deity: sub.deity,
      image: sub.image || 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=800',
      history: sub.history,
      significance: "Crowdsourced Heritage Story",
      rituals: [
        { "name": "General Darshan", "time": "6:00 AM - 8:00 PM", "description": "Standard visitor hours." }
      ],
      darshanTimings: {
        "morning": "6:00 AM - 12:00 PM",
        "evening": "4:00 PM - 8:00 PM",
        "note": "Timings subject to local custom."
      },
      festivals: [],
      dressCode: "Modest attire representing respect for cultural values.",
      safetyRules: ["Follow local guidance.", "Respect religious sentiments."],
      lockerAvailable: false,
      shoeStand: true,
      helpline: "N/A",
      mapUrl: "",
      youtubeId: "",
      mantra: {
        "text": "Om Namah Shivaya",
        "translation": "Universal chant of peace and divinity.",
        "audioUrl": "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      },
      nearbyFacilities: {
        "hotels": ["Local Dharamshalas and Homestays"],
        "transport": ["State buses and auto-rickshaws"]
      },
      isUserContributed: true,
      contributorName: sub.contributorName
    }));

  res.json([...seededTemples, ...approvedSubmissions]);
});

// 2. POST /api/contribute - Submit a new hidden temple story
app.post('/api/contribute', (req, res) => {
  const { name, state, city, deity, image, history, contributorName, contributorEmail } = req.body;

  if (!name || !state || !city || !deity || !history || !contributorName || !contributorEmail) {
    return res.status(400).json({ error: 'All fields except image are required.' });
  }

  const submissions = readJSONFile(SUBMISSIONS_FILE);
  const newSubmission = {
    id: String(Date.now()),
    name,
    state,
    city,
    deity,
    image,
    history,
    contributorName,
    contributorEmail,
    approved: false,
    submittedAt: new Date().toISOString()
  };

  submissions.push(newSubmission);
  if (writeJSONFile(SUBMISSIONS_FILE, submissions)) {
    res.status(201).json({ message: 'Submission successfully received. It will be reviewed by our admin team shortly.', submission: newSubmission });
  } else {
    res.status(500).json({ error: 'Failed to save submission.' });
  }
});

// 3. GET /api/submissions - Get all pending/approved submissions (for Admin panel)
app.get('/api/submissions', (req, res) => {
  const submissions = readJSONFile(SUBMISSIONS_FILE);
  res.json(submissions);
});

// 4. POST /api/submissions/:id/approve - Approve a temple story
app.post('/api/submissions/:id/approve', (req, res) => {
  const { id } = req.params;
  const submissions = readJSONFile(SUBMISSIONS_FILE);
  
  const subIndex = submissions.findIndex(sub => sub.id === id);
  if (subIndex === -1) {
    return res.status(404).json({ error: 'Submission not found.' });
  }

  submissions[subIndex].approved = true;
  if (writeJSONFile(SUBMISSIONS_FILE, submissions)) {
    res.json({ message: 'Submission approved successfully.', submission: submissions[subIndex] });
  } else {
    res.status(500).json({ error: 'Failed to update submission.' });
  }
});

// 5. DELETE /api/submissions/:id - Reject or delete a submission
app.delete('/api/submissions/:id', (req, res) => {
  const { id } = req.params;
  let submissions = readJSONFile(SUBMISSIONS_FILE);
  
  const subExists = submissions.some(sub => sub.id === id);
  if (!subExists) {
    return res.status(404).json({ error: 'Submission not found.' });
  }

  submissions = submissions.filter(sub => sub.id !== id);
  if (writeJSONFile(SUBMISSIONS_FILE, submissions)) {
    res.json({ message: 'Submission deleted successfully.' });
  } else {
    res.status(500).json({ error: 'Failed to delete submission.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`DevaBhumi API Server running on port ${PORT}`);
});
