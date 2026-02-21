import express, { application } from 'express';
import { createFeedback, updateFeedback, deleteFeedback, getAllFeedback } from '../controllers/feedback.controllers.js';


const router = express.Router();



// get all feedback
router.get('/', getAllFeedback);

// create feedback 
router.post('/', createFeedback);

// update feedback 
router.put('/:id', updateFeedback);

// delete feedack 
router.delete('/:id', deleteFeedback);

export default router;