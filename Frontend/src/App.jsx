import React from 'react';
import Home from './pages/Home.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RecipePage from './pages/RecipePage.jsx';
import MealPlanner from './pages/MealPlanner.jsx';
import RecipeDetails from './pages/RecipeDetails.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import FavoritesPage from './pages/FavoritesPage.jsx';
import SmartBites from './pages/SmartBites.jsx';
import AboutUs from './pages/AboutUs.jsx';
import LocomotiveScroll from 'locomotive-scroll';

const App = () => {

const locomotiveScroll = new LocomotiveScroll();

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/recipes' element={<RecipePage />} />
        <Route path='/mealplanner' element={<MealPlanner />} />
        <Route path='/recipe/:id' element={<RecipeDetails />} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/favorites' element={<FavoritesPage />} />
        <Route path='/smartbites' element={<SmartBites />} />
        <Route path='/aboutus' element={<AboutUs />}></Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
