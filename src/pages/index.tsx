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
					&apos;s insurance platform (GrabInsure), focusing on frontend &amp; platform infrastructure, observability, security hardening, and AI-assisted developer workflows. Previously, I built enterprise banking systems at Accenture in Kuala Lumpur, worked at{' '}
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
					stack='TypeScript, React, Node.js, AWS, OpenTelemetry, CI/CD'
					body='Leading cross-team platform infrastructure, observability, security hardening, AI-assisted CI/verification workflows, and regional insurance product launches across Southeast Asia.'
					highlights={[
						'Migrated consumer and partner webviews to S3 + CloudFront, cutting frontend services by 67% with zero downtime, and co-led platform consolidation with self-serve product configuration UIs.',
						'Rolled out OpenTelemetry tracing (100% across 31 services), structured PII-safe logging, Pyroscope profiling, and security hardening across ~200 public endpoints.',
						'Built autonomous CI test optimization loops (suites up to 91% faster, ~75% lower runner-minutes) and live-service verification tooling to ship high-volume AI-assisted delivery with 0 production bugs.',
						'Built guest checkout & account-linking backend and shipped regional insurance launches across Singapore, Indonesia, and Thailand.',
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
