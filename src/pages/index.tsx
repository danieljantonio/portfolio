import { faGithubAlt, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

import Card from '../components/common/card.common';
import Head from 'next/head';
import Link from 'next/link';
import LinkIcon from '../components/common/link-icon.common';
import type { NextPage } from 'next';
import s from '../styles/pages/index.module.scss';

const Home: NextPage = () => {
	return (
		<>
			<Head>
				<title>Daniel Antonio</title>
				<meta name='description' content='Daniel Jedidiah Antonio — Senior Software Engineer' />
				<link rel='icon' href='/favicon.ico' />
			</Head>
			<div>
				<div className='title'>Hi, I&apos;m Daniel J. Antonio</div>
				<div className='paragraph'>
					I am a senior full-stack software engineer based in Jakarta, Indonesia with 6+ years of experience building scalable web platforms, backend services, and consumer products. I currently work on{' '}
					<a href='https://www.grab.com' target='_blank' className='highlight' rel='noreferrer'>
						Grab
					</a>
					&apos;s insurance platform (GrabInsure), specializing in{' '}
					<span className='highlight'>AI &amp; agentic development</span>, frontend &amp; platform infrastructure, observability, and security hardening—building autonomous coding-agent loops, live-service verification guardrails, and mentoring teams on practical, cost-effective AI workflows. Previously, I built enterprise banking systems at Accenture in Kuala Lumpur, worked at{' '}
					<a href='https://pixlr.com' target='_blank' className='highlight' rel='noreferrer'>
						Pixlr
					</a>
					, and consulted on freelance web and mobile products.
				</div>
				<div className={s['icon-container']}>
					<LinkIcon url='https://github.com/danieljantonio' icon={faGithubAlt} />
					<LinkIcon url='https://www.linkedin.com/in/daniel-antonio-647329161/' icon={faLinkedin} />
					<LinkIcon url='https://www.instagram.com/jedidiahaaaaa/' icon={faInstagram} />
					{/* <LinkIcon url='https://www.twitter.com/danieljdanielj/' icon={faTwitter} /> */}
				</div>
				<hr />
			</div>
			<div>
				<div className='header'>What I&apos;ve Been Working On</div>
				<Card
					colorCode='4'
					title='Grab — GrabInsure'
					stack='Agentic Engineering, TypeScript, React, Node.js, AWS, OpenTelemetry'
					body='Leading cross-team agentic engineering workflows, platform infrastructure, observability, security hardening, and regional insurance product launches across Southeast Asia.'
					highlights={[
						'Built autonomous coding-agent loops (detect → fix → benchmark → auto-discard regressions → open MRs; 35+ MRs merged, suites up to 91% faster, ~75% lower runner-minutes) and live-service verification skills keeping high-volume agentic delivery at 0 production bugs.',
						'Drove team-wide AI adoption through tech talks, hands-on workshops (model selection, guardrails, git worktrees), and mentoring engineers to automate daily workflows.',
						'Automated large parts of a ~200-endpoint security audit & remediation with AI, alongside OpenTelemetry tracing (100% across 31 services), structured PII-safe logging, and Pyroscope profiling.',
						'Migrated consumer and partner webviews to S3 + CloudFront (-67% frontend services, zero downtime), co-led platform consolidation with self-serve configuration UIs, and shipped guest checkout & regional launches across SG, ID, and TH.',
					]}
				/>
				<Card
					colorCode='2'
					title='Accenture — Banking Leads Platform'
					stack='React, React Native, Node.js, TypeScript'
					body='Co-led a team of 6 building a sales and campaign leads management and analytics system for a major Asian bank—improving app performance by 70%+, reducing SonarQube technical debt by 91%, and cutting page load times by 65%.'
				/>
				<Card
					colorCode='0'
					title='SimplePOS (Freelance)'
					stack='Next.js, TypeScript, tRPC, Tailwind CSS, RSC'
					body='Designed and built a specialized point-of-sale and automated reporting system for one of Indonesia’s largest martabak chains, enabling managers to oversee 4x more stores.'
				/>
				<div className='paragraph'>
					See more work and freelance projects on the{' '}
					<Link href='/projects' className='highlight'>
						Projects
					</Link>{' '}
					page.
				</div>
			</div>
		</>
	);
};

export default Home;
