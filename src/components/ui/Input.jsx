const Input = ({
	label,
	type = 'text',
	name,
	value,
	onChange,
	placeholder,
	icon,
	required = false,
	...props
}) => {
	return (
		<div className='input-container'>
			{label && <label className='input-label'>{label}</label>}
			<div className='input-wrapper'>
				{icon && <span className='input-icon'>{icon}</span>}
				<input
					type={type}
					name={name}
					value={value}
					onChange={onChange}
					placeholder={placeholder}
					required={required}
					className='input-field'
					{...props}
				/>
			</div>
		</div>
	)
}

export default Input
