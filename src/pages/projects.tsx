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
				stack='TypeScript, React, Node.js, AWS, OpenTelemetry, Pyroscope'
				body='Full-stack, platform infrastructure, observability, security, and AI-workflow engineering across Grab’s regional insurance platform.'
				highlights={[
					'Platform & Frontend Infrastructure: Migrated consumer and partner webviews to S3 + CloudFront, cutting frontend services by 67% with zero downtime; co-led platform consolidation and built self-serve product configuration UIs; upgraded all 7 frontend services to Node 24 LTS.',
					'Observability & Security Hardening: Rolled out OpenTelemetry tracing across 31 backend services (100%), PII-safe structured logging, and Pyroscope profiling; audited ~200 public endpoints, replaced catch-all routing with explicit allowlists and rate limits, and eliminated PII/token leaks.',
					'AI Workflows & CI Performance: Built an autonomous CI test optimization loop (35+ MRs merged, router suites down 91%, suite runs down 42–62%, runner-minutes down ~75%) and live-service verification skills, shipping high-volume AI-assisted delivery with 0 production bugs.',
					'Regional Product Launches & Guest Checkout: Built guest purchase and account-linking backend (decoupled login, reusable Email/WhatsApp OTP) and shipped full-stack launches across Singapore, Indonesia, and Thailand (EV/Hybrid motor, scam protection, and income protection).',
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
