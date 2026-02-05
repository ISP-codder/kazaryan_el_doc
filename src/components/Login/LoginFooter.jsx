const LoginFooter = () => {
	return (
		<div className='login-footer'>
			<p className='footer-text'>© 2023 DocFlow System. Все права защищены.</p>
			<div className='footer-links'>
				<a href='#' className='footer-link'>
					Политика конфиденциальности
				</a>
				<span className='divider'>|</span>
				<a href='#' className='footer-link'>
					Условия использования
				</a>
				<span className='divider'>|</span>
				<a href='#' className='footer-link'>
					Поддержка
				</a>
			</div>
			<p className='version-info'>Версия 1.0.0</p>
		</div>
	)
}

export default LoginFooter
