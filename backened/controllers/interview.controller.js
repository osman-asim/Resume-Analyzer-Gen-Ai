import express from "express";

import { InterviewReport } from "../models/interview.model.js";
import { PDFParse } from "pdf-parse";
import { GenerateResumepdf, interviewReportGenerator } from "../services/ai.services.js";
async function interviewReportController  (req, res, next)  {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "resume is required" });
    }
    const resumeContent = await new PDFParse(
      Uint8Array.from(req.file.buffer),
    ).getText();
    const { selfDescription, jobDescription } = req.body;

    const interviewReportByAi = await interviewReportGenerator({
      resume: resumeContent.text,
      selfDescription,
      jobDescription,
    });
    const interviewReport = await InterviewReport.create({
      userId: req.user.userid,
      resume: resumeContent.text,
      selfDescription,
      jobDescription,
      ...interviewReportByAi,
    });

    return res
      .status(200)
      .json({
        success: true,
        message: "interview report created",
        data: interviewReport,
      });
  } catch (error) {
    next(error);
  }
};

async  function getInterviewReportByIdController(req, res, next) {
  try {
    const { interviewId } = req.params;

    const interviewReport = await InterviewReport.findOne({
      _id: interviewId,
      userId: req.user.userid,
    });

    if (!interviewReport) {
      return res.status(404).json({
        message: "Interview report not found.",
      });
    }

    res.status(200).json({
      message: "Interview report fetched successfully.",
      interviewReport,
    });
  } catch (error) {
    next(error);
  }
}

async function getAllInterviewReportsController(req, res, next) {
  try {
    const interviewReports = await InterviewReport.find({ userId: req.user.id })
      .sort({ createdAt: -1 })
      .select(
        "-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan",
      );

    res.status(200).json({
      message: "Interview reports fetched successfully.",
      interviewReports,
    });
  } catch (error) {
    next(error);
  }
}

async function generateResumePdfController(req, res) {
  const { interviewId } = req.params;
  const interviewReport = await InterviewReport.findOne({
    _id: interviewId,
    userId: req.user.userid,
  });

  if (!interviewReport) {
    return res.status(404).json({
      message: "Intervie report not found.",
    });
  }

  const { resume, jobDescription, selfDescription } = interviewReport;

  const pdfBuffer = await GenerateResumepdf({
    resume,
    jobDescription,
    selfDescription,
  });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=resume_${interviewId}.pdf`,
  });

  res.send(pdfBuffer);
}

export  {
  interviewReportController,
  getInterviewReportByIdController,
  generateResumePdfController,
  getAllInterviewReportsController,
};