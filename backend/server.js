import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Setup Upload Directory
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Serve static files from uploads
app.use('/uploads', express.static(uploadDir));

// Multer Storage Configuration
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Databases arrays for our endpoints
const tasks = [
    "Give your partner a 30 second hug",
    "Whisper something cute in their ear",
    "You owe your partner a kiss",
    "Let your partner choose a song and slow dance",
    "Compliment them for 1 minute",
    "Recreate your favorite memory together",
    "Tell one secret crush moment",
    "Do your best romantic pose",
    "Write a love note on their hand",
    "Stare into each other's eyes for 60 seconds without blinking"
];

const dares = [
    "Kiss challenge: wherever they point!",
    "Hug challenge: the longest hug wins!",
    "Dance challenge: do a silly modern dance!",
    "Compliment challenge: aggressive compliments only!",
    "Truth question: What is your favorite physical feature of mine?",
    "Funny dare: Speak in a funny accent for the next 2 minutes.",
    "Share a mildly embarrassing story.",
    "Give a 1-minute massage.",
    "Send a cute selfie right now."
];

const ideas = [
    "Watch a romantic movie together tonight",
    "Cook something together",
    "Write a love note and hide it",
    "Take a cute couple photo right now",
    "Plan a surprise date for this weekend",
    "Build a blanket fort and cuddle",
    "Go for a late-night walk and hold hands",
    "Play a board game where the winner gets a kiss"
];


// API Endpoints
app.get('/api/random-task', (req, res) => {
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    res.json({ task: randomTask });
});

app.get('/api/random-dare', (req, res) => {
    const randomDare = dares[Math.floor(Math.random() * dares.length)];
    res.json({ dare: randomDare });
});

app.get('/api/random-love-idea', (req, res) => {
    const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
    res.json({ idea: randomIdea });
});

app.post('/api/upload', upload.single('memory'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }
    const fileUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    res.json({ message: "File uploaded successfully!", url: fileUrl });
});

// Endpoint to fetch all uploaded memories (for the random surprises)
app.get('/api/memories', (req, res) => {
    fs.readdir(uploadDir, (err, files) => {
        if (err) {
            return res.status(500).json({ error: "Could not retrieve files" });
        }
        // Filter only for actual image files to avoid serving hidden files like .DS_Store
        const imageFiles = files.filter(file => 
            ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(path.extname(file).toLowerCase())
        );
        const fileUrls = imageFiles.map(file => `${req.protocol}://${req.get('host')}/uploads/${file}`);
        res.json({ memories: fileUrls });
    });
});

app.delete('/api/memories/:filename', (req, res) => {
    const filename = req.params.filename;
    const filePath = path.join(uploadDir, filename);

    fs.unlink(filePath, (err) => {
        if (err) {
            console.error("Failed to delete memory:", err);
            return res.status(500).json({ error: "Could not delete file" });
        }
        res.json({ message: "Memory deleted successfully!" });
    });
});

app.listen(PORT, () => {
    console.log(`Backend server running playfully on port ${PORT} 💖`);
});
