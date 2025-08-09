import React, { useContext } from 'react'
import {assets, dummyEducatorData} from '../../assets/assets'
import {UserButton , useUser} from '@clerk/clerk-react'
import {Link} from 'react-router-dom'
import { AppContext } from '../../context/AppContext'
import ThemeToggle from '../ThemeToggle'

const NavBar = () => {

  const educatorData = dummyEducatorData
  const {user} = useUser()
  const { isDarkMode } = useContext(AppContext)

  return (
    <div className={`flex items-center justify-between px-4 md:px-8 border-b py-3 transition-colors duration-300 ${
      isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-500'
    }`}>
      <Link to='/'>
        <img src={isDarkMode ? assets.logo_dark : assets.logo} alt='Logo' className='w-28 lg:w-32'/>
      </Link>
      <div className='flex items-center gap-5 relative'>
        <ThemeToggle />
        <div className={`flex items-center gap-5 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
          <p>Hi! {user ? user.fullName : 'Developers'}</p>
          {user ? <UserButton /> : <img className='max-w-8' src={assets.profile_img}/>}
        </div>
      </div>
    </div>
  )
}

export default NavBar
