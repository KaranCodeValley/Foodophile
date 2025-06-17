import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'; // to get the recipe ID from the URL
import Navbar from '../components/Navbar'; // navbar component
import DOMPurify from 'dompurify'; // to clean HTML from API (for safety)

const RecipeDetails = () => {
  const { id } = useParams(); // get recipe ID from URL

  // states to hold recipe data, nutrition label, loading, error, etc.
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [nutritionLabel, setNutritionLabel] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // states for speech synthesis
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [utterance, setUtterance] = useState(null);

  useEffect(() => {
    // function to fetch recipe details using Spoonacular API
    const fetchRecipeDetails = async () => {
      const apiKey = "0b3ce19451954b7589e63046d6677cff";
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=${apiKey}`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch recipe details: ${response.status}`);
        }
        const data = await response.json();
        setRecipeDetails(data); // save recipe details in state
        await fetchNutritionLabel(); // also fetch nutrition label
      } catch (error) {
        setError(error.message); // show any error
        console.error('Error fetching recipe details:', error);
      } finally {
        setIsLoading(false); // loading is done
      }
    };

    // function to fetch nutrition label (as HTML string)
    const fetchNutritionLabel = async () => {
      const apiKey = "0b3ce19451954b7589e63046d6677cff";
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${id}/nutritionLabel?apiKey=${apiKey}`
        );
        if (!response.ok) {
          throw new Error(`Failed to fetch nutrition label: ${response.status}`);
        }
        const data = await response.text(); // this returns raw HTML
        setNutritionLabel(data); // save it to state
      } catch (error) {
        setError(error.message);
        console.error('Error fetching nutrition label:', error);
      }
    };

    // Load available voices from browser
    const loadVoices = () => {
      const availableVoices = speechSynthesis.getVoices();
      setVoices(availableVoices); // store all voices
      // choose a default voice (Google US English if available)
      setSelectedVoice(
        availableVoices.find(voice => voice.name.includes("Google US English")) || availableVoices[0]
      );
    };

    loadVoices(); // call immediately
    speechSynthesis.onvoiceschanged = loadVoices; // call again when voices are ready

    fetchRecipeDetails(); // fetch the recipe
  }, [id]); // re-run this effect when the recipe ID changes

  

  // Convert instructions text to speech
  const speakSteps = (steps) => {
    if (utterance) {
      speechSynthesis.cancel(); // stop any previous speech
    }
    const newUtterance = new SpeechSynthesisUtterance(steps); // create new speech object
    newUtterance.voice = selectedVoice; // use selected voice
    setUtterance(newUtterance); // save it in state
    speechSynthesis.speak(newUtterance); // start speaking
  };

  // pause, resume, and stop speech
  const handlePause = () => speechSynthesis.pause();
  const handleResume = () => speechSynthesis.resume();
  const handleStop = () => speechSynthesis.cancel();

  // show loading state
  if (isLoading) {
    return <p>Loading recipe details...</p>;
  }

  // show error if any
  if (error) {
    return <p>Error: {error}</p>;
  }

  // main UI
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-zinc-900 text-white p-6 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">{recipeDetails.title}</h1>
          <img
            src={recipeDetails.image}
            alt={recipeDetails.title}
            className="w-full h-auto mb-6 rounded-lg"
          />
          
          {/* Summary */}
          <div className="text-xl mb-6">
            <h2 className="font-bold mb-4">Summary</h2>
            <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(recipeDetails.summary) }} />
          </div>

          {/* Ingredients */}
          <h2 className="text-2xl font-bold mb-4">Ingredients</h2>
          <ul className="mb-6 list-disc list-inside">
            {recipeDetails.extendedIngredients?.map((ingredient) => (
              <li key={ingredient.id}>{ingredient.original}</li>
            ))}
          </ul>

          {/* Instructions + Speech Features */}
          <h2 className="text-2xl font-bold mb-4">Instructions</h2>
          {recipeDetails.analyzedInstructions?.length > 0 ? (
            <div className="space-y-4">
              {recipeDetails.analyzedInstructions[0].steps.map((step) => (
                <p key={step.number}>
                  <span className="font-bold">Step {step.number}:</span> {step.step}
                </p>
              ))}

              {/* Read aloud button */}
              <button
                onClick={() => speakSteps(recipeDetails.analyzedInstructions[0].steps.map(step => step.step).join('. '))}
                className="mt-4 bg-green-600 text-white p-2 rounded hover:bg-green-500"
              >
                Read Steps Aloud
              </button>

              {/* Voice selection and controls */}
              <div className="mt-4">
                <h3 className="text-lg font-bold">Select Voice:</h3>
                <select
                  value={selectedVoice?.name}
                  onChange={(e) =>
                    setSelectedVoice(voices.find(voice => voice.name === e.target.value))
                  }
                  className="mt-2 p-2 rounded bg-gray-800 text-white"
                >
                  {voices.map((voice) => (
                    <option key={voice.name} value={voice.name}>{voice.name}</option>
                  ))}
                </select>
                <div className="mt-2">
                  <button onClick={handlePause} className="bg-yellow-500 text-white p-2 rounded hover:bg-yellow-400 mr-2">Pause</button>
                  <button onClick={handleResume} className="bg-blue-500 text-white p-2 rounded hover:bg-blue-400 mr-2">Resume</button>
                  <button onClick={handleStop} className="bg-red-500 text-white p-2 rounded hover:bg-red-400">Stop</button>
                </div>
              </div>
            </div>
          ) : (
            <p>No instructions available for this recipe.</p>
          )}

          {/* Nutrition Label */}
          <br />
          <h2 className="text-2xl font-bold mb-4">Nutritional Information</h2>
          {nutritionLabel ? (
            <div>
              <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(nutritionLabel) }} />
            </div>
          ) : (
            <p>No nutritional information available.</p>
          )}

        
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
