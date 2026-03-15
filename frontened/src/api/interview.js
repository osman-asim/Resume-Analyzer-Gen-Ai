import axiosInstance from "@/lib/axios";

// axiosInstance
export const generateReport = async ({
  resume,
  jobDescription,
  selfDescription,
}) => {
  console.log(resume, "resume");
  const formData = new FormData();

  if (resume) {
    formData.append("resume", resume);
  }

  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);

  const { data } = await axiosInstance.post(
    "/interview/interviewReport",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );

  return data.data;
};

export const getReportById = async (id) => {
  const { data } = await axiosInstance.get(`/interview/interviewReport/${id}`);
  return data;
};

export const getAllReports = async () => {
  const { data } = await axiosInstance.get("/interview/interviewReports");
  return data.interviewReports;
};

export const getResumePdf = async (id) => {
  try {
    const response = await axiosInstance.get(
      `/interview/downloadReport/${id}`,
      { responseType: "blob" },
    );

    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement("a");

    link.href = url;
    link.download = `resume_${id}.pdf`;

    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    console.log(error);
  }
};