import { useState } from 'react'
import './App.css'

const faqItems = [
	{
		id: 1,
		question: 'What is this project about?',
		answer: 'This is a beginner-friendly React mini project that demonstrates a FAQ accordion component.',
	},
	{
		id: 2,
		question: 'How do I get started?',
		answer: 'Start by building the static HTML and CSS first, then add React interactivity step by step.',
	},
	{
		id: 3,
		question: 'Do I need advanced React skills?',
		answer: 'No. This project only needs basic state, click events, conditional rendering, and mapping over data.',
	},
	{
		id: 4,
		question: 'Can I customize this component?',
		answer: 'Yes. You can change the colors, spacing, questions, answers, and icons to match your own style.',
	},
]

function App() {
	const [activeId, setActiveId] = useState(1)

	return (
		<main className="faq-page">
			<section className="faq">
				<header className="faq__header">
					<h1 className="faq__title">FAQs</h1>

					<p className="faq__description">
						Find quick answers to the most common questions.
					</p>
				</header>
				<div className="faq__list">
					{faqItems.map((item) => (
						<article
							key={item.id}
							className={
								item.id === activeId
									? 'faq__item faq__item--active'
									: 'faq__item'
							}>
							<h2 className="faq__question">
								<button
									onClick={() => setActiveId(item.id)}
									className="faq__button"
									type="button"
									aria-expanded={item.id === activeId}
									aria-controls={`faq-answer-${item.id}`}>
									<span>{item.question}</span>
									<span className="faq__icon">
										{item.id === activeId ? '-' : '+'}
									</span>
								</button>
							</h2>
							{item.id === activeId && (
								<p
									className="faq__answer"
									id={`faq-answer-${item.id}`}>
									{item.answer}
								</p>
							)}
						</article>
					))}
				</div>
			</section>
		</main>
	)
}

export default App
