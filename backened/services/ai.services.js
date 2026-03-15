import { GoogleGenAI } from "@google/genai";
import z from "zod";
import zodToJsonSchema from "zod-to-json-schema";
import puppeteer from "puppeteer"; 
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey:process.env.GOOGLE_API_KEY
});

const interviewReportFormat = z.object({
  title: z
    .string()
    .describe(
      "title of the job position for which the interview report is generated",
    ),
  matchScore: z
    .number()
    .describe(
      "a score between 0 and 100 indicating how well the candidate's profile matches the job requirements",
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z
          .string()
          .describe("the specific skill that the candidate is lacking"),
        severity: z
          .string()
          .describe(
            "the severity of the skill gap, categorized as low, medium, or high",
          ),
      }),
    )
    .describe(
      "a list of skill gaps identified in the candidate's profile, along with their severity levels",
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe(
            "a specific technical question that the candidate should answer in the interview",
          ),
        intension: z
          .string()
          .describe(
            "the intention behind asking the technical question in the interview",
          ),
        answer: z
          .string()
          .describe(
            "the answer to the technical question that the candidate should provide in the interview",
          ),
      }),
    )
    .describe(
      "a list of technical questions and answers that the candidate should be prepared to discuss in the interview",
    ),
  behaviourQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe(
            "a specific behavioural question that the candidate should answer in the interview",
          ),
        intension: z
          .string()
          .describe(
            "the intention behind asking the behavioural question in the interview",
          ),
        answer: z
          .string()
          .describe(
            "the answer to the behavioural question that the candidate should provide in the interview",
          ),
      }),
    )
    .describe(
      "a list of behavioural questions and answers that the candidate should be prepared to discuss in the interview",
    ),
  preparationPlan: z
    .array(
      z.object({
        focus: z
          .string()
          .describe(
            "the main focus area for the candidate's interview preparation",
          ),
        day: z.number().describe("the specific day of the preparation plan"),
        tasks: z
          .array(
            z.object({
              task: z
                .string()
                .describe(
                  "a specific task or activity that the candidate should undertake to prepare for the interview",
                ),
            }),
          )
          .describe(
            "a list of tasks that the candidate should complete as part of their interview preparation plan",
          ),
      }),
    )
    .describe(
      "a day-wise preparation plan for the candidate to follow in order to improve their chances of success in the interview",
    ),
});

async function interviewReportGenerator({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `
You are an expert career coach.

Generate a structured interview report for the candidate.

Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}


Return ONLY JSON. Do not return anything else.
`;
 const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(interviewReportFormat),
    },
  });
  return JSON.parse(response.text);
}




async function generatePdfbuffer(htmlContent) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: "networkidle0" });
  const pdfBuffer = await page.pdf({
    format: "A4",
    margin: { top: "7px", bottom: "7px", left: "7px", right: "7px" },
  });
  await browser.close();
  return pdfBuffer;
}





async function GenerateResumepdf({ resume, selfDescription, jobDescription }) {
  const prompt = `Generate resume for a candidate with the following details:
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}

    the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
    The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
    The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
    you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
    The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
    The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.`;

  const resumeFormat = z.object({
    html: z
      .string()
      .describe(
        "html content of the resume which can be converted to pdf using any library like puppeteer",
      ),
  });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(resumeFormat),
    },
  });
  const jsonContent = JSON.parse(response.text);
  const pdfbuffer = await generatePdfbuffer(jsonContent.html); // Add await here
  return pdfbuffer;
}

export { interviewReportGenerator, GenerateResumepdf };
