import express from 'express'
import upload from '../middleware/upload.js'
import { updateLogo, getLogo } from '../controllers/LogoControllers.js'
import { verifyFirebaseToken } from "../middleware/authMiddleware.js";

const logoRouter = express.Router(); 


//admin only
logoRouter.put('/logo' , verifyFirebaseToken, upload.single('logo') , updateLogo);

//frontend
logoRouter.get('/logo' , getLogo);

export default logoRouter;
