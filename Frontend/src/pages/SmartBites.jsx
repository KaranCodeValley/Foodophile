import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { GoogleGenerativeAI } from "@google/generative-ai";

function SmartBites() {
  const [leftoverFood, setLeftoverFood] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_KEY = 'AIzaSyAEJ3gcc3z2OjBH1bbwLv5FzhS5epto6vg'; //  Gemini API
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const handleInputChange = (e) => {
    setLeftoverFood(e.target.value);
  };

  const handleSubmit = async () => {
    if (!leftoverFood) {
      setError('Please enter leftover food.');
      return;
    }

    setLoading(true);
    setError('');
    setRecipes([]);

    const prompt = `Generate recipes using leftover ${leftoverFood}. Add <br> after every sentence.`;
    const recipeChunks = [];

    try {
      const response = await model.generateContentStream(prompt);

      for await (const chunk of response.stream) {
        recipeChunks.push(await chunk.text());
      }

      // Clean and format the generated text with <br> line breaks
      const formatted = recipeChunks
        .join(' ')
        .replace(/##|\*/g, '')        // Remove markdown
        .replace(/\n+/g, ' ')         // Remove extra newlines
        .replace(/recipe/gi, '<br><br>Recipe')
        .trim()
        .replace(/\. /g, '');     // Add <br> after periods

      setRecipes([{ title: "Generated Recipe", description: formatted }]);
    } catch (err) {
      setError(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-zinc-900 text-white p-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">SmartBites</h1>

          <input
            type="text"
            value={leftoverFood}
            onChange={handleInputChange}
            placeholder="Enter leftover food"
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 mb-4"
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-red-600 p-2 rounded hover:bg-red-500"
          >
            Generate Recipes
          </button>

          {loading && <p className="mt-4">Loading...</p>}
          {error && <p className="mt-4 text-red-500">{error}</p>}

          {recipes.length > 0 && (
            <div className="mt-6">
              <h3 className="text-2xl font-bold mb-4">Recipes Found:</h3>
              <ul className="space-y-4">
                {recipes.map((r, i) => (
                  <li key={i} className="p-4 rounded bg-gray-800 border border-gray-700">
                    <h4 className="text-xl font-semibold">{r.title}</h4>
                    <p
                      className="mt-2"
                      dangerouslySetInnerHTML={{ __html: r.description }}
                    ></p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default SmartBites;
