import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv'
import connectDB from './Config/db.js'
import router from './routes/authRoutes.js';
import AdminRouter from './routes/adminRoutes.js';
import logoRouter from './routes/LogoRoutes.js';
import ModeWorkRouter from './routes/howItWorksRoutes.js';
import servicesRouter from './routes/ServiceRoutes.js';
import statRouter from './routes/statRoutes.js';
import feedbackRouter from './routes/feedbackRoutes.js';
import faqRouter from './routes/FAQRoutes.js'
import servicesDetailsRouter from './routes/serviceDetailsRoutes.js';
import doctorRoutes from "./routes/DoctorRoutes.js";
import missionRoutes from "./routes/MissionRoutes.js";
import healingSectionRoutes from "./routes/healingSectionRoutes.js";
import galleryRoutes from "./routes/GalleryRoutes.js";
import gallerySettingsRoutes from './routes/gallerySettingsRoutes.js'
import websiteSettingsRoutes from "./routes/websiteSettingsRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

//connectDB
connectDB();

app.use("/api/", router);
app.use('/api/admin', AdminRouter);
app.use('/api/site', logoRouter); // logo change router 
app.use('/api/how-it-works', ModeWorkRouter) // mode of work api 
app.use('/api/services', servicesRouter); // sevices icon api
app.use('/api/stats', statRouter); // stat icon api. 
app.use('/api/feedback', feedbackRouter); //feedback endpoint. 
app.use('/api', faqRouter); //faq endpoint. 
app.use('/api/services', servicesDetailsRouter); // services details endpoint.
app.use("/api/doctor", doctorRoutes);
app.use("/api/mission", missionRoutes); // mission endpoint. 
app.use("/api/healing-section", healingSectionRoutes); //about -page endpoint. 
app.use("/api/gallery", galleryRoutes);
app.use("/api/gallery-settings", gallerySettingsRoutes);
app.use("/api/settings", websiteSettingsRoutes);
app.get("/api/ping", (req, res) => res.status(200).send("pong"));

// Keep Render backend awake
setInterval(() => {
  fetch("https://mindtrick-com-backend.onrender.com/api/ping")
    .then(() => console.log("Self-ping successful. Kept awake."))
    .catch((err) => console.log("Self-ping failed:", err.message));
}, 14 * 60 * 1000); // 14 mins

const PORT = process.env.PORT || 4500;

app.listen(PORT, () => {
     console.log(`Server running on port ${PORT}`);
})