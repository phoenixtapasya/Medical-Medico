import React from "react"
import Nav from "./Nav"

const Hero = () => {
	return (
		<section className="py-20 px-4">
			<div className='w-full flex justify-center items-center flex-col mb-16'>
				<Nav />
			</div>
			<div className='w-full flex justify-center items-center flex-col max-w-4xl mx-auto'>
				<h1 className='head_text mb-6'>
					<span className='orange_gradient'>Medical Medico</span>
					<br />
					<span className='text-gray-900 dark:text-white'>AI-Powered Medical Analysis</span>
				</h1>
				<h2 className='desc mb-8'>
					Transform your medical reports into clear, actionable insights. Our advanced AI technology helps you understand your health data and make informed decisions about your medical journey.
				</h2>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<a href="/ocr" className="primary_btn text-lg px-8 py-4">
						Start Analysis
					</a>
					<a href="/medical" className="secondary_btn text-lg px-8 py-4">
						Browse Medicines
					</a>
				</div>
			</div>
		</section>
	)
}

export default Hero
