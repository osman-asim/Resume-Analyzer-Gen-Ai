import express from "express";
import { isAuthentication } from "../middleware/isAuthentication.js";
import {
  interviewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController,
} from "../controllers/interview.controller.js";
import storage from "../middleware/file.middleware.js";

export const interviewRoute = express.Router();

interviewRoute
  .route("/interviewReport")
  .post(isAuthentication, storage.single("resume"), interviewReportController);

interviewRoute
  .route("/interviewReport/:interviewId")
  .get(
    isAuthentication,
    getInterviewReportByIdController,
  );

interviewRoute
  .route("/interviewReports")
  .get(isAuthentication, getAllInterviewReportsController);

interviewRoute
  .route("/downloadReport/:interviewId")
  .get(isAuthentication, generateResumePdfController);
