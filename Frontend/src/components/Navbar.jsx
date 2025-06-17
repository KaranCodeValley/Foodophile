import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from "react-router-dom";
import "boxicons";
import { useDispatch, useSelector } from 'react-redux';
import store from '@/redux/store';
import { setUser } from '@/redux/authSlice';
import { toast } from 'sonner';
import axios from 'axios';
import { USER_API_END_POINT } from '@/utils/constant';

function Navbar() {
  const { user } = useSelector(store => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.message);
    }
  }

  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      setIsVisible(currentScrollY < lastScrollY);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className={`fixed z-[999] w-full px-6 sm:px-12 lg:px-20 text-white py-4 font-['Neue Montreal'] flex justify-between items-center
      ${isVisible ? 'translate-y-0' : '-translate-y-full'} transition-transform duration-300
      ${isScrolled ? 'bg-opacity-10 backdrop-blur-lg' : 'bg-transparent'}`}>

      {/* Logo */}
      <div className='flex items-center gap-2'>
        <box-icon name='bowl-hot' type='solid' color='#fbfdfa' size="40px"></box-icon>
        <div className='logo text-[18px] font-semibold flex flex-col items-start'>
          <p>Foodo</p>
          <p>Phile</p>
        </div>
      </div>

      {/* Hamburger Menu */}
      <button 
        className="block lg:hidden text-white" 
        onClick={() => setIsMenuOpen(!isMenuOpen)}>
        <box-icon name="menu" size="30px" color="white"></box-icon>
      </button>

      {/* Navigation Links */}
      <div className={`links flex gap-10 ${isMenuOpen ? 'block' : 'hidden'} lg:flex`}>
        {user ? (
          <>
            <Link to="/" className="text-lg font-light">Home</Link>
            <Link to="/recipes" className="text-lg font-light">Recipes</Link>
            <Link to="/mealplanner" className="text-lg font-light">Meal Planner</Link>
            <Link to="/smartbites" className="text-lg font-light">Smart Bites</Link>
            <Link to="/aboutus" className="text-lg font-light ml-32">About Us</Link>
            <button onClick={logoutHandler} className="text-lg font-light">
              {user.fullname}
            </button>
          </>
        ) : (
          <>
            <Link to="/aboutus" className="text-lg font-light">About Us</Link>
            <Link to="/login" className="text-lg font-light ">Login</Link>
          </>
        )}
      </div>
    </div>
  );
}

export default Navbar;
