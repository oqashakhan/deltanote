import express from "express"
import Note from "../models/Note.js";
const router = express.Router();

// fetch  note
router.get("/", async (req, res) => {
    try {
        const notes = await Note.find({}).sort({createdAt:-1});
        res.json(notes)
    } catch (error) {
        res.json(error)
        console.log(error)
    }
})
// fetch  note byee ID 
router.get("/:id", async (req, res) => {
    try {
        const notes = await Note.findById(req.params.id)
        res.json(notes)
    } catch (error) {
        res.json(error)
        console.log(error)
    }
})

// create a new note 
router.post("/", async (req, res) => {
   try {
    const {title ,content} =req.body;
    const newNote = new Note({title,content})
        
    await newNote.save();
    res.status(201).json({messege:"note added succesfully"})
   } catch (error) {
      res.json(error)
        console.log(error)
   }
})
// update note 
router.put("/:id", async (req, res) => {
   try {
     const {title,content} =req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id,{title,content})
    if(!updatedNote) return res.status(404).json({messege:"Note not FOund"})
    res.status(200).json({updatedNote})
   } catch (error) {
   res.json(error)
        console.log(error + "note update faild")
   }
})

// delete note 
router.delete("/:id", async (req, res) => {
     try {
     const {title,content} =req.body;
    const deletedNote = await Note.findByIdAndDelete(req.params.id,{title,content})
    res.status(200).json({deletedNote})
   } catch (error) {
   res.json(error)
        console.log(error + "note deleteion faild ")
   }
})

export default router;

