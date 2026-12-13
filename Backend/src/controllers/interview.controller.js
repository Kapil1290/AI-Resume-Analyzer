const pdfParse = require('pdf-parse')
const generateInterviewReport = require('../services/ai.service')
const interviewReportModel = require('../models/interviewReport.model')


/**
 * @description controller to generate the self description and report 
 */


async function generateInterviewReportController(req, res){
    try {
        let resumeText = "";
        if (req.file && req.file.buffer) {
            try {
                // pdf-parse usage for buffer
                const pdfData = await pdfParse(req.file.buffer);
                resumeText = pdfData.text || "";
            } catch (pdfErr) {
                console.warn("PDF parsing fallback:", pdfErr.message);
            }
        }

        const { selfDescription, jobDescription } = req.body;

        const interviewReportByAI = await generateInterviewReport({
            resume: resumeText,
            selfDescription: selfDescription || "",
            jobDescription: jobDescription || ""
        });

        const interviewReport = await interviewReportModel.create({
            user: req.user.id || req.user._id,
            resume: resumeText,
            selfDescription: selfDescription || "",
            jobDescription: jobDescription || "",
            ...interviewReportByAI
        });

        return res.status(201).json({
            message: "Interview Report generated successfully..",
            interviewReport
        });
    } catch (error) {
        console.error("Error in generateInterviewReportController:", error);
        return res.status(500).json({
            error: error.message || "Failed to generate interview report"
        });
    }
}

/**
 * @description Controller to get the interview report by interviewID 
*/

async function getInterviewReportByIdController(req, res){
    const{interviewId} = req.params;

    const interviewReport = await interviewReportModel.findOne({_id:interviewId, user:req.user.id})
    if(!interviewReport){
        return res.status(404).json({
            message:"Report Not Found"
        })
    }


    return res.status(200).json({
        message:"Report successfully found.",
        interviewReport
    })
}

/**
 * @description Controller to get all report in sorted order
*/

async function getAllInterviewReports(req, res){
    const interviewReports = await interviewReportModel.find({user:req.user.id}).sort({createdAt:-1}).select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")

    res.status(201).json({
        message:"Interview reports are fetched.",
        interviewReports
    })
}

module.exports = { generateInterviewReportController, getInterviewReportByIdController, getAllInterviewReports }