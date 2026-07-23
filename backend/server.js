const express = require("express");
const cors = require('cors');
const app = express();
require("dotenv").config();
const PORT = 5000;
const connectDB = require("./config/db.js");
const path = require("path");
const multer = require("multer");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF, DOC, and DOCX files are allowed'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: fileFilter
});

const companyRoutes = require("./routes/companyRoutes.js");
const applicationRoutes = require("./routes/applicationRoutes");
const authRoutes = require("./routes/authRoutes");
const driveRoutes = require("./routes/driveRoutes.js");
const dashboardRoutes = require("./routes/dashboardRoutes");

app.use("/applications", applicationRoutes);
app.use("/auth", authRoutes);
app.use("/company", companyRoutes);
app.use("/drive", driveRoutes);
app.use("/dashboard", dashboardRoutes);

async function startServer() {
    await connectDB();
    app.listen(PORT, () => {
        console.log("Server is running on port " + PORT);
    });
}

startServer();