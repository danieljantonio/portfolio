import Card from '../components/common/card.common';
import { NextPage } from 'next';

const Projects: NextPage = () => {
	return (
		<div>
			<div className='title'>Projects</div>

			<div className='header'>Work &amp; Platform Engineering</div>
			<Card
				colorCode='4'
				title='Grab — GrabInsure'
				stack='Agentic Engineering, TypeScript, React, Node.js, AWS, OpenTelemetry'
				body='Agentic development, platform infrastructure, observability, security hardening, and regional product launches for Grab’s insurance platform.'
				highlights={[
					'AI & Agentic Workflows: Built autonomous CI optimization loops (35+ MRs, suites up to 91% faster, ~75% lower runner-minutes) and live-service verification guardrails, keeping high-volume delivery at 0 production bugs.',
					'Team Enablement: Led internal AI talks, hands-on workshops (model choice, guardrails, git worktrees), and peer mentoring.',
					'Observability & Security: Automated security audits across ~200 public endpoints (zero PII/token leaks) and rolled out 100% OpenTelemetry tracing across 31 services plus Pyroscope profiling.',
					'Platform & Product Delivery: Migrated webviews to S3 + CloudFront (-67% services, zero downtime), built self-serve product configuration UIs, and shipped guest checkout & regional launches across SG, ID, and TH.',
				]}
			/>
			<Card
				colorCode='2'
				title='Accenture — Banking Leads Platform'
				stack='React, React Native, Node.js, TypeScript'
				body='Co-led a team of 6 in Kuala Lumpur, Malaysia building a sales and campaign leads management and analytics system for a major Asian bank. Improved app performance by 70%+, reduced SonarQube technical debt by 91%, and cut page load times by 65% while keeping delivery on track with leaner resources.'
			/>
			<Card
				colorCode='3'
				title='Pixlr — Global i18n & Growth'
				stack='JavaScript, React, Node.js, Payments'
				body='Built a full-scale i18n translation management system expanding Pixlr.com to 28 additional languages. Integrated social logins (+15% new registrations) and a recurring subscription payment gateway (+25% subscription rates).'
				href='https://pixlr.com'
			/>

			<hr />

			<div className='header'>Freelance Projects</div>
			<Card
				colorCode='0'
				title='SimplePOS — Martabak Pecenongan 78'
				stack='Next.js, TypeScript, tRPC, Tailwind CSS, RSC'
				body='Specialized point-of-sale and automated reporting system built for one of Indonesia’s largest martabak chains, enabling managers to oversee 4x more stores while minimizing human error.'
			/>
			<Card
				colorCode='1'
				title='Shalom Plaques'
				stack='Next.js, React, Express, MongoDB, TypeScript'
				body='Product catalogue and CMS enabling a global woodcraft company to showcase its products to international clients, increasing global exposure and sales by 35%.'
				href='https://shalomplaques.com'
			/>
			<Card
				colorCode='2'
				title='Pustaka Jasa'
				stack='React, React Native, Express, MongoDB, Stripe'
				body='Cross-platform mobile eCommerce app and admin panel for a major Malaysian book distributor, driving RM130K in first-month revenue and 3,000+ users.'
				href='https://play.google.com/store/apps/details?id=com.pustakajasa.esmartapps&hl=en_SG&gl=US'
			/>
		</div>
	);
};

export default Projects;
