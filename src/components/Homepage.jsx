import React from "react"
import Hero from "./Hero"
import Buttons from "./Buttons"
import Footer from "./Footer"
import Features from "./Features"
import Stats from "./Stats"
import HowItWorks from "./HowItWorks"

export default function Homepage() {
	return (
		<main className="min-h-screen">
			<div className='main'>
				<div className='gradient' />
			</div>

			<div className='app'>
				<Hero />
				<Stats />
				<Features />
				<HowItWorks />
				<Buttons />
			</div>
			<Footer />
		</main>
	)
}
