import React from "react"
import { Link } from "react-router-dom"
import "./buttons.css"

const Buttons = () => {
	return (
		<section className="py-16 px-4">
			<div className="max-w-6xl mx-auto">
				<div className="text-center mb-12">
					<h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
						Choose Your Service
					</h2>
					<p className="text-lg text-gray-600 dark:text-gray-300">
						Select the service that best fits your needs
					</p>
				</div>
				
				<div className='flex flex-col lg:flex-row justify-center items-center gap-8 w-full'>
					<Link to='/ocr' className="group w-full max-w-md">
						<div className='feature_card h-full group-hover:scale-105 transition-transform duration-300'>
							<div className="text-center">
								<div className="mb-6">
									<img
										src='../src/assets/upload.png'
										alt='upload'
										className='button-img mx-auto group-hover:scale-110 transition-transform duration-300'
									/>
								</div>
								<h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
									Medical Report Analysis
								</h3>
								<p className='text-gray-600 dark:text-gray-300 mb-6 leading-relaxed'>
									Upload your medical reports and get AI-powered analysis with detailed insights, urgency levels, and comprehensive explanations.
								</p>
								<div className='primary_btn w-full text-center'>
									Upload & Analyze Report
								</div>
							</div>
						</div>
					</Link>
					
					<Link to='/medical' className="group w-full max-w-md">
						<div className='feature_card h-full group-hover:scale-105 transition-transform duration-300'>
							<div className="text-center">
								<div className="mb-6">
									<img
										src='../src/assets/medicine.png'
										alt='medicine'
										className='button-img mx-auto group-hover:scale-110 transition-transform duration-300'
									/>
								</div>
								<h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
									Medicine Information
								</h3>
								<p className='text-gray-600 dark:text-gray-300 mb-6 leading-relaxed'>
									Search our comprehensive database of 50,000+ medicines to get detailed information about uses, dosage, and side effects.
								</p>
								<div className='secondary_btn w-full text-center'>
									Browse Medicine Database
								</div>
							</div>
						</div>
					</Link>
				</div>
			</div>
		</section>
	)
}

export default Buttons
