import React from "react";
import Markdown from "react-markdown";
import rehypehighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

const Right = ({ codeReview }) => {
  return (
    <div className="w-[95vh] h-[95vh] rounded-3xl p-6 bg-gray-800 text-white overflow-auto">
      <h2 className="text-2xl font-bold mb-4">AI Code Review</h2>
      <Markdown rehypePlugins={[rehypehighlight]}>
        {codeReview ||
          "No review yet. Click 'Code Review' to analyze your code."}
      </Markdown>
    </div>
  );
};

export default Right;
