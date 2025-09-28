import React from "react"
import "./hero.css"
import { Link } from "react-router-dom"
import { logo } from "../assets"

const Nav = () => {
	return (
		<nav className='flex justify-between items-center w-full mb-10 pt-3 w-full flex-row'>
			<Link to='/' className="group">
				<img 
					src={logo} 
					alt='Medical Medico Logo' 
					className='logo object-contain group-hover:scale-105 transition-transform duration-300' 
				/>
			</Link>
			<div className="flex items-center space-x-6">
				<Link 
					to='/ocr' 
					className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-300"
				>
					Analyze Report
				</Link>
				<Link 
					to='/medical' 
					className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors duration-300"
				>
					Medicines
				</Link>
			</div>
		</nav>
	)
}

export default Nav
