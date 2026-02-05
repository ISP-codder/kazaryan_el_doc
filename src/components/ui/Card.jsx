const Card = ({
	children,
	className = '',
	padding = '24px',
	shadow = 'medium',
	hover = false,
	onClick
}) => {
	const shadowClasses = {
		none: '',
		small: 'card-shadow-small',
		medium: 'card-shadow-medium',
		large: 'card-shadow-large'
	}

	const hoverClass = hover ? 'card-hover' : ''

	return (
		<div
			className={`card ${shadowClasses[shadow]} ${hoverClass} ${className}`}
			style={{ padding }}
			onClick={onClick}>
			{children}
		</div>
	)
}

export default Card
