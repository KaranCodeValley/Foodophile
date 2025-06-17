import React, { useState } from 'react';
import { useFormik } from 'formik';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const MealPlanner = () => {
  const [mealPlan, setMealPlan] = useState(null);
  const [planDuration, setPlanDuration] = useState('week');

  const apiKey = "0b3ce19451954b7589e63046d6677cff";
        //bbff51e664b347f781bed1ef1f1f8de0
  const formik = useFormik({
    initialValues: {
      proteinIntake: '',
      vegOption: '',
      allergy: '',
      weight: '',
      height: '',
    },
    onSubmit: async (values) => {
      const { proteinIntake, vegOption, allergy } = values;
      const durationParam = planDuration === 'week' ? 'week' : 'day';

      // Add hidden allergy for vegetarian
      let hiddenAllergies = "";
      if (vegOption === "vegetarian") {
        hiddenAllergies = "egg, chicken, kabob";
      }

      // Combine user allergy + hidden vegetarian ones
      const combinedAllergies = [allergy, hiddenAllergies].filter(Boolean).join(', ');

      try {
        let url = `https://api.spoonacular.com/mealplanner/generate?timeFrame=${durationParam}&targetCalories=${proteinIntake}&exclude=${combinedAllergies}&apiKey=${apiKey}`;
        if (vegOption && vegOption !== 'none') {
          url += `&diet=${vegOption}`;
        }

        const response = await fetch(url);
        const data = await response.json();
        setMealPlan(data);
      } catch (error) {
        console.error('Meal plan fetch error:', error);
      }
    },
  });

  const renderMeals = (meals) =>
    meals.map((meal) => (
      <li key={meal.id} className="mb-4">
        <h3 className="text-lg font-semibold">{meal.title}</h3>
        <p>Ready in: {meal.readyInMinutes} minutes</p>
        <p>Servings: {meal.servings}</p>
        <img
          src={`https://spoonacular.com/recipeImages/${meal.id}-556x370.jpg`}
          alt={meal.title}
          className="w-full rounded mt-2"
        />
        <Link to={`/recipe/${meal.id}`}>
          <button className="mt-2 text-blue-500 underline">View More</button>
        </Link>
      </li>
    ));

  const renderWeeklyPlan = () => {
    if (!mealPlan?.week) return null;

    return (
      <table className="min-w-full table-auto border border-gray-600 divide-y divide-gray-700">
        <thead className="bg-zinc-700 text-white">
          <tr>
            <th className="px-4 py-2 text-left">Day</th>
            <th className="px-4 py-2 text-left">Meal 1</th>
            <th className="px-4 py-2 text-left">Meal 2</th>
            <th className="px-4 py-2 text-left">Meal 3</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(mealPlan.week).map(([day, data]) => (
            <tr key={day} className="bg-zinc-800 text-white">
              <td className="border px-4 py-2 capitalize">{day}</td>
              {data.meals.map((meal, idx) => (
                <td key={idx} className="border px-4 py-2">
                  <div>
                    <h4 className="font-semibold text-sm">{meal.title}</h4>
                    <p className="text-xs">Ready in: {meal.readyInMinutes} min</p>
                    <p className="text-xs">Servings: {meal.servings}</p>
                    <img
                      src={`https://spoonacular.com/recipeImages/${meal.id}-312x231.jpg`}
                      alt={meal.title}
                      className="w-full rounded mt-1"
                    />
                    <Link to={`/recipe/${meal.id}`}>
                      <button className="mt-1 text-blue-400 underline text-xs">View More</button>
                    </Link>
                  </div>
                </td>
              ))}
              {data.meals.length < 3 &&
                Array.from({ length: 3 - data.meals.length }).map((_, idx) => (
                  <td key={`empty-${idx}`} className="border px-4 py-2 text-gray-400">
                    N/A
                  </td>
                ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <div>
      <Navbar />
      <div className="p-4 bg-zinc-900 text-white py-20 min-h-screen">
        <div className="flex flex-col md:flex-row gap-5">
          {/* Form Section */}
          <form
            onSubmit={formik.handleSubmit}
            className="bg-zinc-800 p-8 rounded-xl shadow-md w-full md:w-1/3"
          >
            <h2 className="text-2xl font-bold mb-4">Meal Planner</h2>

            {[{ id: 'proteinIntake', label: 'Protein Intake (grams)', type: 'number' },
              { id: 'allergy', label: 'Allergies (comma separated)', type: 'text' },
              { id: 'weight', label: 'Weight (kg)', type: 'number' },
              { id: 'height', label: 'Height (cm)', type: 'number' },
            ].map(({ id, label, type }) => (
              <div className="mb-4" key={id}>
                <label className="block text-sm mb-2" htmlFor={id}>{label}</label>
                <input
                  className="w-full px-3 py-2 bg-zinc-700 rounded"
                  id={id}
                  name={id}
                  type={type}
                  onChange={formik.handleChange}
                  value={formik.values[id]}
                />
              </div>
            ))}

            {/* Dietary Preference Dropdown */}
            <div className="mb-4">
              <label className="block text-sm mb-2" htmlFor="vegOption">Dietary Preference</label>
              <select
                className="w-full px-3 py-2 bg-zinc-700 rounded"
                id="vegOption"
                name="vegOption"
                onChange={(e) => {
                  const selectedDiet = e.target.value;
                  formik.setFieldValue("vegOption", selectedDiet);
                }}
                value={formik.values.vegOption}
              >
                <option value="">Select...</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="none">Non-Vegetarian</option>
              </select>
            </div>

            {/* Plan Duration */}
            <div className="mb-4">
              <label className="block text-sm mb-2">Plan Duration</label>
              <select
                className="w-full px-3 py-2 bg-zinc-700 rounded"
                onChange={(e) => setPlanDuration(e.target.value)}
                value={planDuration}
              >
                <option value="week">For a Week</option>
                <option value="day">For a Day</option>
              </select>
            </div>

            <button type="submit" className="w-full bg-[#FB2C36] py-2 rounded font-bold">
              Generate Meal Plan
            </button>
          </form>

          {/* Daily Plan */}
          <div className="bg-zinc-800 p-6 rounded-xl shadow-md w-full">
            <h3 className="text-xl font-bold mb-4">Today's Meal Plan</h3>
            <ul className="flex flex-wrap gap-6">
              {mealPlan?.week &&
                renderMeals(mealPlan.week[Object.keys(mealPlan.week)[0]].meals)}
              {mealPlan?.meals && renderMeals(mealPlan.meals)}
            </ul>
          </div>
        </div>

        {/* Weekly Plan */}
        {planDuration === 'week' && (
          <div className="bg-zinc-800 p-6 mt-5 rounded-xl shadow-md w-full">
            <h3 className="text-xl font-bold">Weekly Meal Plan</h3>
            {renderWeeklyPlan()}
          </div>
        )}
      </div>
    </div>
  );
};

export default MealPlanner;
