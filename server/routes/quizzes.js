import {Router} from "express"; import {Quiz,Attempt} from "../models.js"; import {protect} from "../middleware.js";
const r=Router();
r.get("/",async(req,res,next)=>{try{res.json(await Quiz.find().select("-questions.answer -questions.explanation"));}catch(e){next(e);}});

r.get("/progress/mine", protect, async (req, res, next) => {
    try {
        const attempts = await Attempt.find({
            user: req.user.id
        })
        .populate("quiz", "title subject")
        .sort({ createdAt: -1 });

        res.json(attempts);

    } catch (error) {
        next(error);
    }
});
r.get("/:id",async(req,res,next)=>{try{const q=await Quiz.findById(req.params.id).select("-questions.answer");if(!q)return res.status(404).json({message:"Quiz not found"});res.json(q);}catch(e){next(e);}});
r.post("/:id/submit",protect,async(req,res,next)=>{try{const q=await Quiz.findById(req.params.id);if(!q)return res.status(404).json({message:"Quiz not found"});let score=0;const review=q.questions.map((x,i)=>{const correct=Number(req.body.answers?.[i])===x.answer;if(correct)score++;return{question:x.question,isCorrect:correct,explanation:x.explanation};});await Attempt.create({user:req.user.id,quiz:q.id,score,total:q.questions.length});res.json({score,total:q.questions.length,review});}catch(e){next(e);}});
r.get("/progress/mine",protect,async(req,res,next)=>{try{res.json(await Attempt.find({user:req.user.id}).populate("quiz","title subject").sort({createdAt:-1}));}catch(e){next(e);}});export default r;