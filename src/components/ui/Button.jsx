const Button = ({
	children,
	type = 'button',
	variant = 'primary',
	size = 'medium',
	fullWidth = false,
	isLoading = false,
	onClick,
	style,
	...props
}) => {
	const baseClasses = 'button'
	const variantClasses = {
		primary: 'button-primary',
		outline: 'button-outline',
		text: 'button-text'
	}
	const sizeClasses = {
		small: 'button-small',
		medium: 'button-medium',
		large: 'button-large'
	}
	const widthClass = fullWidth ? 'button-full-width' : ''

	return (
		<button
			type={type}
			className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass}`}
			onClick={onClick}
			disabled={isLoading}
			style={style}
			{...props}>
			{isLoading ? (
				<span className='button-loader'>
					<div className='spinner'></div>
					Загрузка...
				</span>
			) : (
				children
			)}
		</button>
	)
}

export default Button
