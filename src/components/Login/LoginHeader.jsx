const LoginHeader = () => {
	return (
		<div className='login-header'>
			<div className='logo-container'>
				<div className='logo'>
					<svg
						width='42'
						height='42'
						viewBox='0 0 42 42'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'>
						<rect width='42' height='42' rx='8' fill='#4F46E5' />
						<path
							d='M12 22L18 28L30 14'
							stroke='white'
							strokeWidth='3'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
						<path
							d='M22 14H30V22'
							stroke='white'
							strokeWidth='3'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
					</svg>
					<span className='logo-text'>DocFlow</span>
				</div>
				<h1 className='login-title'>Система электронного документооборота</h1>
				<p className='login-subtitle'>
					Безопасный доступ к корпоративным документам
				</p>
			</div>
		</div>
	)
}

export default LoginHeader
