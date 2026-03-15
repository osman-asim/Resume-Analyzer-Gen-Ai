
import mongoose from "mongoose"


 const technicalQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "question is required"]
    },
    intention:{
       type: String,
       required: [true, "intention is required"]},
    answers:
    {
        type:String,
        required:[true, "answers is required"]
    }

},{_id:false})

 const BehaviourQuestionsSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, "question is required"]
    },
    intention:{
       type: String,
       required: [true, "intention is required"]},
    answers:
    {
        type:String,
        required:[true, "answers is required"]
    }

},{_id:false})


 const SkillGap=new mongoose.Schema({
    skill:{
        type:String,
        required:[true, "skill is required"]
    },
    severity:{
        type:String,
        required:[true, "severity is required"],
        enum:["low","medium","high"]
    },
   
},{_id:false})

const preparationPlanSchema = new mongoose.Schema({
    focus: {
        type: String,
        required: [true, "focus is required"]
    },
    tasks: {    
        type: String,
        required: [true, "tasks is required"]
    },
    day:{
        type:Number,
        required: [ true, "Day is required" ]


    }
})
 const InterviewReportSchema =new mongoose.Schema({
    jobDescription: {
        type: String,
    },
    title: {
        type: String,
    },
    resume:{
        type: String,
        required:[ true, "resume is required"]
    },
    selfDescription:{   
        type: String,
    },
    matchScore:{
        type: Number,
        min:0,
        max:100
    },
    technicalQuestions:[technicalQuestionsSchema],
    BehaviourQuestions:[BehaviourQuestionsSchema],
    skillGap:[SkillGap],
    preparationPlan:[preparationPlanSchema]
  ,userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  }

    
},{timestamps:true})

export const InterviewReport = mongoose.model("InterviewReport", InterviewReportSchema)

