
import React, { useState } from "react";

export default function App() {
  const quotes = [
    "Believe you can and you're halfway there.",
    "Your limitation—it's only your imagination.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Dream it. Wish it. Do it.",
    "Success doesn’t just find you. You have to go out and get it.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6">
      <div className="bg-white text-gray-800 shadow-lg rounded-2xl p-8 max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-4">Motivational Quote Generator</h1>
        <p className="text-lg italic mb-6">“{quote}”</p>
        <button
          onClick={getRandomQuote}
          className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-medium"
        >
          New Quote
        </button>
      </div>
    </div>
  );
}
