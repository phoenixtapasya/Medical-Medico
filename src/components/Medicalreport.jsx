import React, { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Nav from "./Nav";
import Footer from "./Footer";
const API_KEY = import.meta.env.VITE_API_KEY;

const genAI = new GoogleGenerativeAI(API_KEY);

const message = `Generate a JSON representation of the medicine's details, and output only valid JSON with no additional commentary. The JSON should include:
{
  "Uses": "",
  "Dosage": "",
  "Side Effects": "",
  "Route": "",
  "Disclaimer": ""
}`;

function Medicalreport() {
  const [inputMessage, setInputMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultJSON, setResultJSON] = useState(null);
  const [error, setError] = useState(null);

  const handleInputChange = (event) => {
    setInputMessage(event.target.value);
  };

  const handleMedicineClick = async (event) => {
    const medicineName = event.target.innerHTML;
    setInputMessage(medicineName);
    await fetchMedicineInfo(medicineName); // ✅ Fetch info when clicking
  };

  const fetchMedicineInfo = async (query) => {
    setIsGenerating(true);
    setError(null);
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
      const response = await model.generateContent(query + " " + message);
      
      // Access the content directly (if already a string) or use .text() if needed
      let content = response.response;
      if (typeof content !== "string") {
        content = await response.response.text();
      }
      console.log("Raw AI Response:", content);
  
      // Use a regex to extract a JSON block from the response
      const jsonMatch = content.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error("No JSON found in the response.");
      }
      const jsonString = jsonMatch[0];
      
      try {
        const jsonResponse = JSON.parse(jsonString);
        setResultJSON(jsonResponse);
      } catch (err) {
        setError("Error: Extracted content is not valid JSON.");
        console.error("JSON Parsing Error:", err);
      }
    } catch (error) {
      console.error(error);
      setError("Error occurred during generation");
    }
    setIsGenerating(false);
  };
  
  
  return (
    <>
      <Nav />
      <div className="w-full flex justify-center items-center flex-col mb-10">
        <h1 className="head_text">
          <span className="orange_gradient">Medicine Database</span>
        </h1>
        <h2 className="desc">
          Search our comprehensive database of 50,000+ medicines for detailed information about usage, dosage, and side effects.
        </h2>

        <div className="flex flex-row justify-around mt-5">
          {["Aspirin", "DOLO 65", "Crocin", "i-Pill", "Combiflame", "Diclofanac"].map(
            (medicine) => (
              <div
                key={medicine}
                onClick={handleMedicineClick}
                className="cursor-pointer hover:scale-105 transition-transform duration-300 rounded-full bg-white dark:bg-gray-800 border-solid border-2 border-primary-500 dark:border-primary-400 px-5 mx-2 text-gray-900 dark:text-white hover:bg-primary-50 dark:hover:bg-primary-900/20"
              >
                {medicine}
              </div>
            )
          )}
          <div className="orange_gradient px-2 pt-1 text-sm">1M+ Medicines</div>
        </div>
      </div>

      <div className="flex flex-col w-full items-center justify-center">
        <input
          placeholder="Search for a medicine"
          type="text"
          className="w-full p-5 rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white max-w-2xl focus:border-primary-500 dark:focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-200 dark:focus:ring-primary-800"
          value={inputMessage}
          onChange={handleInputChange}
        />
        <button
          onClick={() => fetchMedicineInfo(inputMessage)}
          className="my-5 primary_btn w-full max-w-2xl h-12 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isGenerating}
        >
          <p className="text-sm">{isGenerating ? "Generating..." : "Submit"}</p>
        </button>
      </div>

      {error && <p className="text-red-500 dark:text-red-400 text-center">{error}</p>}

      {resultJSON && (
        <div className="max-w-2xl mx-auto">
          {Object.entries(resultJSON).map(([key, value]) => (
            <div key={key} className="my-5 p-5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-lg">
              <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">{key}:</h3>
              <p className="text-gray-700 dark:text-gray-300">{value}</p>
            </div>
          ))}
        </div>
      )}

      <Footer />
    </>
  );
}

export default Medicalreport;
