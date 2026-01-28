const express = require("express")
const router = express.Router()

//Index - post
router.get("/",(req,res)=>{
    res.send("All posts")
})

//show - post
router.get("/:id",(req,res)=>{
    res.send("Get for Show  posts")
})

//POST - post
router.post("/",(req,res)=>{
    res.send("Post for posts")
})

//DELETE - post
router.delete("/:id",(req,res)=>{
    res.send("Delete for posts")
})

module.exports = router;