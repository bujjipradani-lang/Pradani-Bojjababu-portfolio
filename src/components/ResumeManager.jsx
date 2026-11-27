import { useEffect, useRef, useState } from "react";
import { readResume, replaceResume } from "../resumeStorage";

const DEFAULT_PDF = "/Pradani_Bojjababu_Resume_Edited.pdf";
const DEFAULT_DOCX = "/Pradani_Bojjababu_Resume_Edited.docx";

function ResumeManager() {
  const [uploadedPdf, setUploadedPdf] = useState(null);
  const [uploadedDocx, setUploadedDocx] = useState(null);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const pdfUrl = useRef("");
  const docxUrl = useRef("");
  const inputRef = useRef(null);

  useEffect(() => {
    Promise.all([readResume("pdf"), readResume("docx")])
      .then(([pdf, docx]) => {
        if (pdf?.blob) {
          pdfUrl.current = URL.createObjectURL(pdf.blob);
          setUploadedPdf(pdfUrl.current);
        }
        if (docx?.blob) {
          docxUrl.current = URL.createObjectURL(docx.blob);
          setUploadedDocx(docxUrl.current);
        }
      })
      .catch(() => setStatus("Uploads are not supported in this browser."));

    return () => {
      if (pdfUrl.current) URL.revokeObjectURL(pdfUrl.current);
      if (docxUrl.current) URL.revokeObjectURL(docxUrl.current);
    };
  }, []);

  const handleUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const extension = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx"].includes(extension)) {
      setStatus("Please upload a PDF or DOCX file.");
      event.target.value = "";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setStatus("The resume must be smaller than 10 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);
    setStatus("");
    try {
      await replaceResume(extension, file);
      const nextUrl = URL.createObjectURL(file);
      if (extension === "pdf") {
        if (pdfUrl.current) URL.revokeObjectURL(pdfUrl.current);
        pdfUrl.current = nextUrl;
        setUploadedPdf(nextUrl);
      } else {
        if (docxUrl.current) URL.revokeObjectURL(docxUrl.current);
        docxUrl.current = nextUrl;
        setUploadedDocx(nextUrl);
      }
      setStatus("Resume uploaded successfully.");
    } catch {
      setStatus("Upload failed. The previous resume is unchanged.");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const pdfHref = uploadedPdf || DEFAULT_PDF;
  const docxHref = uploadedDocx || DEFAULT_DOCX;

  return (
    <>
      <div className="resume-actions">
        <a href={pdfHref} target="_blank" rel="noreferrer" className="resume-btn">
          Open Resume
        </a>
        <a href={pdfHref} download="Pradani_Bojjababu_Resume.pdf" className="resume-btn">
          Download Resume PDF
        </a>
        <a href={docxHref} download="Pradani_Bojjababu_Resume.docx" className="resume-btn resume-btn-outline">
          Download DOCX
        </a>
        <button
          type="button"
          className="resume-btn resume-btn-outline"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload Latest Resume"}
        </button>
        <input
          ref={inputRef}
          className="resume-file-input"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleUpload}
        />
      </div>
      {status && <p className="resume-upload-status" role="status">{status}</p>}
    </>
  );
}

export default ResumeManager;
