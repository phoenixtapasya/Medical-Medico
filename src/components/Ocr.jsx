import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { jsPDF } from "jspdf";
import Footer from "./Footer";
import Nav from "./Nav";

const OCR_API_KEY = import.meta.env.VITE_OCR_API_KEY; // Vision API Key
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;; // Gemini API Key


export default function Ocr() {
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [result, setResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const cleanOCRText = (text) => text.replace(/\s+/g, " ").trim();

  const handleChangeImage = (event) => {
    const selectedImage = event.target.files[0];
    if (selectedImage) {
      setImage(selectedImage);
      setImagePreview(URL.createObjectURL(selectedImage));
    }
  };

  const convertImageToBase64 = (image) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result.split(",")[1]);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(image);
    });
  };

  const analyzeImage = async (base64Image) => {
    const body = JSON.stringify({
      requests: [
        {
          image: { content: base64Image },
          features: [{ type: "TEXT_DETECTION", maxResults: 10 }],
        },
      ],
    });

    try {
      const response = await fetch(
        `https://vision.googleapis.com/v1/images:annotate?key=${OCR_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: body,
        }
      );
      const data = await response.json();
      return data.responses?.[0]?.textAnnotations?.[0]?.description || "No text found.";
    } catch (error) {
      console.error("Error in OCR API:", error);
      return "Error processing image.";
    }
  };



const interpretTextWithGemini = async (ocrText) => {
  const cleanedText = cleanOCRText(ocrText);
  const prompt = ` in a very clean text no bold no anything justv plain text Interpret this diagnosed medical report into clear, plain language that is easy for the doctor to understand. Include comprehensive details such as the patient's full medical history, complete test report results, and the diagnosed disease. Provide a summary of exactly 100 words that explains the condition, its future implications, recommended precautions, and its overall seriousness. Create an 'Urgency' section and assign a priority:

- **Red (High Priority):** Critical cases requiring immediate action.
- **Orange (Medium Priority):** Cases that need regular monitoring.
- **Green (Low Priority):** Routine check-ups and minor ailments.

OCR Text: ${cleanedText}`;

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-lite" });
    const response = await model.generateContent(prompt);
    
    // Extract the response text and clean it
    const generatedText = response.response.text();
    return generatedText;
  } catch (error) {
    console.error("Error in Gemini API:", error);
    return "Error interpreting text.";
  }
};


  const convertImageToText = async (event) => {
    event.preventDefault();
    if (!image) {
      alert("Please upload an image first.");
      return;
    }
    try {
      setIsLoading(true);
      setIsGenerating(true);
      
      const base64Image = await convertImageToBase64(image);
      const extractedText = await analyzeImage(base64Image);
      console.log("Extracted Text:", extractedText);
      
      const interpretedText = await interpretTextWithGemini(extractedText);
      setResult(interpretedText);
    } catch (err) {
      console.error("Error:", err);
    } finally {
      setIsLoading(false);
      setIsGenerating(false);
    }
  };

  // 🆕 Function to Generate PDF
  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.setFont("helvetica");
    
    doc.setFontSize(16);
    doc.text("Interpreted Medical Report", 20, 20);

    doc.setFontSize(12);
    let yPos = 30; // Start position for text

    const lines = doc.splitTextToSize(result, 170);
    lines.forEach((line) => {
      if (yPos >= 270) { 
        doc.addPage();
        yPos = 20;
      }
      doc.text(line, 20, yPos);
      yPos += 7;
    });

    doc.save("Medical_Report.pdf");
  };

  return (
    <>
      <div className="w-full flex justify-center items-center flex-col">
        <Nav />
      </div>
      <div className="flex flex-col items-center w-full max-w-xl p-12 mx-auto rounded-lg shadow-xl glass_card">
        <form className="grid gap-3 w-full">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Upload a file</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Accepted formats: .png, .jpg</p>
            <label
              htmlFor="image-upload"
              className="group relative mt-2 flex h-72 cursor-pointer flex-col items-center justify-center rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 shadow-sm transition-all hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Uploaded preview"
                  className="h-full w-full object-cover rounded-md"
                />
              ) : (
                <div className="absolute flex flex-col items-center justify-center px-10">
                  <svg
                    className="h-5 w-5 text-gray-500"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path>
                    <path d="M12 12v9"></path>
                    <path d="m16 16-4-4-4 4"></path>
                  </svg>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Click to upload.</p>
                </div>
              )}
            </label>
            <input
              onChange={handleChangeImage}
              id="image-upload"
              name="image-upload"
              type="file"
              accept="image/*"
              className="hidden"
            />
          </div>
          <button
            style={{ backgroundColor: isGenerating ? "grey" : "#eb5c0c" }}
            onClick={convertImageToText}
            className="primary_btn w-full h-10 text-sm"
            disabled={isGenerating}
          >
            {isGenerating ? "Generating..." : "Generate report"}
          </button>
        </form>
      </div>
      <div className="mt-10">
        <div className="flex flex-col items-center w-full max-w-xl py-12 mx-auto rounded-lg shadow-xl glass_card">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Interpreted Medical Report</h2>
          <div className="stored-result mt-4 text-gray-700 dark:text-gray-300">
            {isLoading ? <p className="text-center">Processing...</p> : <p className="whitespace-pre-wrap">{result}</p>}
          </div>
          {result && (
            <button
              onClick={downloadPDF}
              className="mt-4 primary_btn"
            >
              Download Report
            </button>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
