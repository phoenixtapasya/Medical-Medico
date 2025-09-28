import React from "react"

const Footer = () => {
	return (
		<footer className='mt-20 py-12 px-4 bg-gray-50/50 dark:bg-gray-900/50'>
			<div className="max-w-6xl mx-auto">
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
					<div className="md:col-span-2">
						<h3 className="text-2xl font-bold orange_gradient mb-4">Medical Medico</h3>
						<p className="text-gray-600 dark:text-gray-300 mb-4 max-w-md">
							Empowering healthcare with AI-powered medical report analysis and comprehensive medicine information.
						</p>
						<div className="flex space-x-4">
							<span className="text-sm text-gray-500 dark:text-gray-400">🔒 Secure & Private</span>
							<span className="text-sm text-gray-500 dark:text-gray-400">⚡ Fast Processing</span>
							<span className="text-sm text-gray-500 dark:text-gray-400">🎯 Accurate Results</span>
						</div>
					</div>
					
					<div>
						<h4 className="font-semibold text-gray-900 dark:text-white mb-4">Services</h4>
						<ul className="space-y-2 text-gray-600 dark:text-gray-300">
							<li><a href="/ocr" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Report Analysis</a></li>
							<li><a href="/medical" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Medicine Database</a></li>
							<li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">PDF Reports</a></li>
						</ul>
					</div>
					
					<div>
						<h4 className="font-semibold text-gray-900 dark:text-white mb-4">Support</h4>
						<ul className="space-y-2 text-gray-600 dark:text-gray-300">
							<li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Help Center</a></li>
							<li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Privacy Policy</a></li>
							<li><a href="#" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors">Terms of Service</a></li>
						</ul>
					</div>
				</div>
				
				<div className="border-t border-gray-200 dark:border-gray-700 pt-8">
					<div className="flex flex-col md:flex-row justify-between items-center">
						<p className="text-gray-600 dark:text-gray-300 text-sm">
							© 2024 Medical Medico. All rights reserved.
						</p>
						<p className="text-gray-500 dark:text-gray-400 text-sm mt-2 md:mt-0">
							Presented by Tapasya
						</p>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
