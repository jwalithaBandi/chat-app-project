import React, { useState } from "react";

const AnswerFeedback = ({ onLike, onDislike }) => {
  const [selected, setSelected] = useState(null);

  const handleLike = () => {
    setSelected("like");
    onLike();
  };

  const handleDislike = () => {
    setSelected("dislike");
    onDislike();
  };

  return (
    <div className="flex items-center gap-4 mt-2">
      <button
        onClick={handleLike}
        className={`px-3 py-2 rounded-md border ${
          selected === "like"
            ? "bg-green-500 text-white border-green-600"
            : "bg-gray-200 dark:bg-gray-700"
        }`}
      >
        👍 Like
      </button>

      <button
        onClick={handleDislike}
        className={`px-3 py-2 rounded-md border ${
          selected === "dislike"
            ? "bg-red-500 text-white border-red-600"
            : "bg-gray-200 dark:bg-gray-700"
        }`}
      >
        👎 Dislike
      </button>
    </div>
  );
};

export default AnswerFeedback;