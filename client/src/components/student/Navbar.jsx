import React, { useContext } from 'react';
import { assets } from '../../assets/assets';
import { Link, useLocation } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';
import { toast } from 'react-toastify';
import axios from 'axios';
import ThemeToggle from '../ThemeToggle';

const Navbar = () => {

  const location = useLocation();

  const isCoursesListPage = location.pathname.includes('/course-list');

  const { backendUrl, isEducator, setIsEducator, navigate, getToken, isDarkMode } = useContext(AppContext)

  const { openSignIn } = useClerk()
  const { user } = useUser()

  const becomeEducator = async () => {

    try {

      if (isEducator) {
        navigate('/educator')
        return;
      }

      const token = await getToken()
      const { data } = await axios.get(backendUrl + '/api/educator/update-role', { headers: { Authorization: `Bearer ${token}` } })
      if (data.success) {
        toast.success(data.message)
        setIsEducator(true)
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className={`flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 border-b py-4 transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-gray-800 border-gray-600' 
        : isCoursesListPage 
          ? 'bg-white border-gray-500' 
          : 'bg-cyan-100/70 border-gray-500'
    }`}>
      <img onClick={() => navigate('/')} src={isDarkMode ? assets.logo_dark : assets.logo} alt="Logo" className="w-28 lg:w-32 cursor-pointer" />
      <div className="md:flex hidden items-center gap-5">
        <ThemeToggle />
        <div className={`flex items-center gap-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
          <div className="flex items-center gap-5">
            {
              user && <>
                <button onClick={becomeEducator} className="hover:text-blue-500 transition-colors">
                  {isEducator ? 'Educator Dashboard' : 'Become Educator'}
                </button>
                | <Link to='/my-enrollments' className="hover:text-blue-500 transition-colors">My Enrollments</Link>
              </>
            }
          </div>
        </div>
        {user
          ? <UserButton />
          : <button onClick={() => openSignIn()} className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full transition-colors">
            Create Account
          </button>}
      </div>
      {/* For Phone Screens */}
      <div className='md:hidden flex items-center gap-2 sm:gap-5'>
        <ThemeToggle className="mr-2" />
        <div className={`flex items-center gap-1 sm:gap-2 max-sm:text-xs ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
          <button onClick={becomeEducator} className="hover:text-blue-500 transition-colors">
            {isEducator ? 'Educator Dashboard' : 'Become Educator'}
          </button>
          | {
            user && <Link to='/my-enrollments' className="hover:text-blue-500 transition-colors">My Enrollments</Link>
          }
        </div>
        {user
          ? <UserButton />
          : <button onClick={() => openSignIn()}>
            <img src={assets.user_icon} alt="" />
          </button>}
      </div>
    </div>
  );
};

export default Navbar;