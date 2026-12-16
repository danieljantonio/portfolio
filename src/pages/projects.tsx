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
					'L4–L5 Agentic Workflows & Orchestration: Built multi-repo, full-stack (FE/BE) agent orchestrations, self-improving CI/CD loops (35+ MRs, suites up to 91% faster, ~75% lower runner-minutes), proof-backed live-service verification, and autonomous MR/PR babysitters—keeping high-volume delivery at 0 production bugs.',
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

			<div className='header'>Agentic Engineering (L4–L5) &amp; Personal Builds</div>
			<Card
				colorCode='0'
				title='Realm Ctrl'
				stack='L4–L5 Agentic Engineering, Next.js 16, React 19, tRPC, Drizzle ORM, PGlite, Neon'
				body='Bilingual (ID/EN), mobile-first event logistics, transport dispatch, and worship scheduling platform—built end-to-end with harness-first autonomy, verification proofs, and autonomous PR babysitting.'
				highlights={[
					'Harness-First Verification & Proofs: Embedded PGlite (zero-Docker Postgres parity) behind a single lint/typecheck/Vitest gate plus Playwright E2E proofs, TruffleHog secret scanning, pnpm audit, and self-hardening pre-merge CI.',
					'Query & API Performance: Collapsed initial worship schedule seeding from ~477 sequential DB queries to 3 bulk inserts and consolidated board fetches from 5 round-trips to 1 PostgreSQL query.',
					'Field UX & RBAC: Role-themed workspaces (Admin, Coordinator, Transport PIC), Excel/CSV bulk import, bottom-sheet driver controls, and enforced first-login password rotation.',
				]}
			/>
			<Card
				colorCode='1'
				title='Redominate Heritage'
				stack='L4–L5 Agentic Engineering, Next.js 16, Payload CMS v3, tRPC, Neon Postgres, Cloudflare R2'
				body='Invite-only knowledge archive and discipleship learning platform built through full-stack multi-model agent swarms, parallel git worktrees, autonomous PR babysitters, and codified repo context.'
				highlights={[
					'Multi-Model Full-Stack Orchestration: Routed security-critical backend/auth API design to higher-reasoning models while fanning out parallel frontend/UX workers across isolated git worktrees with autonomous PR babysitting through CI.',
					'Context Engineering & Self-Improving CI: Codified AGENTS.md guardrails, CONTEXT.md ubiquitous domain language, ADRs, and automated E2E/unit verification proofs across 30+ merges.',
					'Knowledge Pipeline: Shipped drag-and-drop bulk uploads with retry, browser OCR-to-Markdown extraction, tag filtering, fuzzy search, audit trails, and short-link onboarding templates.',
				]}
			/>
			<Card
				colorCode='4'
				title='Agentic 4K Video Production Pipeline'
				stack='DaVinci Resolve Studio API, Python, FFmpeg, Parallel Subagents, rclone'
				body='End-to-end automated 4K 10-bit S-Log3 editing, captioning, audio mastering, and cloud delivery workflow—extending agentic engineering beyond web apps.'
				highlights={[
					'Code-First Over Heavy MCP: Used direct Python scripting against DaVinci Resolve Studio’s typed API and hardware-accelerated FFmpeg (VideoToolbox) instead of bloated MCP wrappers for lower token overhead and higher accuracy.',
					'Parallel Subagent Captioning: Fanned out 3 concurrent verbatim captioner subagents across 18 preaching clips alongside reusable 16:9 and vertical 4K intro/outro renders.',
					'Resource-Aware Batch Mastering: Rendered 23 finished videos with CPU/thermal throttling, -16 LUFS audio normalization & crossfades, and automated zero-duplicate Google Drive delivery.',
				]}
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
