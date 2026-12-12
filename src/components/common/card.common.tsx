import { FC } from 'react';
import s from '../../styles/components/card.module.scss';

interface Props {
	title: string;
	body: string;
	href?: string;
	stack?: string;
	highlights?: string[];
	colorCode: string;
}

const Card: FC<Props> = ({ title, body, href, stack, highlights, colorCode }) => {
	const content = (
		<>
			<div className={`${s['card-brand']} ${s[`cb-${colorCode}`]}`}></div>
			<div className={s['card-content']}>
				<div className={s['card-header']}>
					<div className={s['card-title']}>{title}</div>
					{stack ? <div className={s['card-stack']}>{stack}</div> : null}
				</div>
				<div className={s['card-body']}>{body}</div>
				{highlights && highlights.length > 0 ? (
					<ul className={s['card-list']}>
						{highlights.map((item) => (
							<li key={item}>{item}</li>
						))}
					</ul>
				) : null}
			</div>
		</>
	);

	if (href) {
		return (
			<a href={href} className={s['card']} target='_blank' rel='noreferrer'>
				{content}
			</a>
		);
	}

	return <div className={`${s['card']} ${s['card-static']}`}>{content}</div>;
};

export default Card;
