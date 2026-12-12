import { FC } from 'react';
import Link from 'next/link';
import s from '../../styles/components/header.module.scss';
import { useRouter } from 'next/router';

const Header: FC = () => {
	const { pathname } = useRouter();
	return (
		<div className={s['nav-container']}>
			<div className={s['gradient']}></div>
			<nav className={s['nav']}>
				<Link href='/' className={s['brand']}>
					Jedidiah.dev
				</Link>
				<div className={s['nav-items']}>
					<Link href='/' className={pathname === '/' ? s['nav-active'] : ''}>
						Home
					</Link>
					<Link href='/about' className={pathname === '/about' ? s['nav-active'] : ''}>
						About
					</Link>
					<Link href='/projects' className={pathname === '/projects' ? s['nav-active'] : ''}>
						Projects
					</Link>
					<Link href='/contact' className={pathname === '/contact' ? s['nav-active'] : ''}>
						Contact
					</Link>
				</div>
			</nav>
		</div>
	);
};

export default Header;
