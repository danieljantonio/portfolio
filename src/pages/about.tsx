import { NextPage } from 'next';
import Image from 'next/image';
import s from '../styles/pages/about.module.scss';

const About: NextPage = () => {
	return (
		<div className={s['about']}>
			<div className={s['image-container']}>
				<Image src='/static/images/daniel-drumming.jpg' className={s['image']} height={500} width={880} alt='daniel drumming' />
			</div>
			<div className={s['text-container']}>
				<div className={s['header']}>Who am I?</div>
				<div className={s['paragraph']}>
					My name is Daniel Jedidiah Antonio, a senior full-stack software engineer based in Jakarta, Indonesia. I graduated with a BSc (Hons) in Computer Science and a Master of Business Administration, completing the latter while working at{' '}
					<a href='https://pixlr.com' target='_blank' rel='noreferrer' className='highlight'>
						Pixlr.com
					</a>{' '}
					and consulting on freelance projects.
				</div>
				<div className={s['paragraph']}>
					I currently work at{' '}
					<a href='https://www.grab.com' target='_blank' rel='noreferrer' className='highlight'>
						Grab
					</a>{' '}
					on GrabInsure, where I focus on <span className='highlight'>L4–L5 AI &amp; agentic engineering</span>, platform infrastructure, observability, and security. I design multi-repo and full-stack (frontend + backend) agent orchestrations, self-improving CI/CD pipelines, proof-driven verification guardrails, and autonomous MR/PR babysitters—while mentoring engineers through AI talks and workshops and shipping regional insurance products across Southeast Asia. Before Grab, I co-led a banking leads platform at Accenture in Kuala Lumpur, Malaysia and built eCommerce, CMS, and point-of-sale systems for clients across Indonesia and Malaysia.
				</div>
				<div className={s['paragraph']}>
					Outside of work, I spend my time playing the drums, managing a 55-person church music team, enjoying a good cup of coffee, playing DotA 2, and occasionally joining charitable events. I love finding better systems to learn, mentor others, and keep growing.
				</div>
				<div className={s['paragraph']}>
					If you&apos;d like to know more about me and my activities, feel free to follow me on{' '}
					<a className='highlight' href='https://instagram.com/jedidiahaaaaa' target='_blank' rel='noreferrer'>
						Instagram
					</a>
					.
				</div>
			</div>
			<hr />
			<div>
				<div className={s['text-container']}>
					<div className={s['header']}>Work Experience</div>
					<div className={s['row-experience']}>
						<div className={s['highlight']}>Grab (GrabInsure)</div>
						<div className={s['work-details']}>
							<div className={s['work-role']}>Senior Software Engineer</div>
							<div className={s['work-date']}>2025 - Present</div>
						</div>
					</div>
					<div className={s['row-experience']}>
						<div className={s['highlight']}>Accenture</div>
						<div className={s['work-details']}>
							<div className={s['work-role']}>Senior Full-Stack Developer (Contract)</div>
							<div className={s['work-date']}>2024 - 2025</div>
						</div>
					</div>
					<div className={s['row-experience']}>
						<div className={s['highlight']}>Freelance</div>
						<div className={s['work-details']}>
							<div className={s['work-role']}>Tech Consultant &amp; Full-Stack Developer</div>
							<div className={s['work-date']}>2020 - Present</div>
						</div>
					</div>
					<div className={s['row-experience']}>
						<div className={s['highlight']}>Pixlr</div>
						<div className={s['work-details']}>
							<div className={s['work-role']}>Web Application Developer</div>
							<div className={s['work-date']}>2019 - 2021</div>
						</div>
					</div>
				</div>
			</div>
			<hr />
			<div>
				<div className={s['text-container']}>
					<div className={s['header']}>Skills &amp; Capabilities</div>
					<div className={s['skill-group']}>
						<div className={s['skill-title']}>AI &amp; Agentic Engineering (L4–L5)</div>
						<div className={s['skill-items']}>
							Multi-repo &amp; full-stack (FE/BE) orchestrations, autonomous MR/PR babysitters, self-improving CI/CD loops, proof-driven &amp; live-service verification guardrails, multi-model orchestration &amp; parallel subagent swarms, context engineering (AGENTS.md, domain glossaries, ADRs), code-first automation (Python/CLI over heavy MCPs), AI-assisted security auditing, parallel git worktrees, team enablement &amp; workshops
						</div>
					</div>
					<div className={s['skill-group']}>
						<div className={s['skill-title']}>Full-Stack &amp; Frontend</div>
						<div className={s['skill-items']}>
							TypeScript, JavaScript, React, Next.js (RSC, SSG/SSR), React Native, Tailwind CSS, tRPC, Redux, React Query
						</div>
					</div>
					<div className={s['skill-group']}>
						<div className={s['skill-title']}>Backend, Cloud &amp; Observability</div>
						<div className={s['skill-items']}>
							Node.js, Express, REST APIs, PostgreSQL (Neon, PGlite), Drizzle ORM, MongoDB, Prisma, AWS (S3, CloudFront), Cloudflare R2, OpenTelemetry, Pyroscope, Playwright E2E, CI/CD optimization &amp; sharding
						</div>
					</div>
					<div className={s['skill-group']}>
						<div className={s['skill-title']}>Engineering Leadership</div>
						<div className={s['skill-items']}>
							Cross-team technical ownership, zero-downtime migrations, security hardening, mentoring &amp; technical workshops
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default About;
