import express from 'express';
import { createStat, updateStat, deleteStat, getAllStats } from '../controllers/stat.controller.js';
import upload from '../middleware/upload.js'



const router = express.Router(); 

//get stat 
router.get('/', getAllStats);

//create stat 
router.post('/', upload.single('image') , createStat);

// update stat 
router.put('/:id' , upload.single('image') , updateStat);


//delete stat
router.delete('/:id' , upload.single('image') , deleteStat);


export default router;


