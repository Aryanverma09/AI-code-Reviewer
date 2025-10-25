import React, { useEffect, useState } from "react";
import Prism from "prismjs";
import "prismjs/themes/prism.css";
import "prismjs/components/prism-jsx";
import Editor from "react-simple-code-editor";
import axios from "axios";

const Left = ({ setCodeReview }) => {
  const [code, setCode] = useState(`()=>{console.log('Hello Lodu')}`);

  const reviewCode = async () => {
    try {
      const response = await axios.post("http://localhost:3000/ai/get-review", { code });
      setCodeReview(response.data.review); // ✅ sends data to parent
    } catch (error) {
      console.error("❌ Error reviewing code:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    Prism.highlightAll();
  }, [code]);

  return (
    <div className="w-[95vh] h-[95vh] rounded-3xl p-4 relative bg-gray-700 flex flex-col overflow-auto">
      <Editor
        value={code}
        onValueChange={(newCode) => setCode(newCode)}
        highlight={(newCode) => Prism.highlight(newCode, Prism.languages.javascript, "javascript")}
        padding={10}
        style={{
          fontFamily: "Fira Code, monospace",
          fontSize: 18,
          color: "white",
          backgroundColor: "transparent",
          minHeight: "90%",
        }}
      />
      <button
        onClick={reviewCode}
        className="absolute bottom-6 right-6 bg-blue-500 py-3 px-6 text-xl uppercase rounded-full hover:bg-blue-600 transition-all"
      >
        Code Review
      </button>
    </div>
  );
};

export default Left;
