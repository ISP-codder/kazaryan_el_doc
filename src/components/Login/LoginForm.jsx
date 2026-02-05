import { useState } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'

const LoginForm = ({ onSubmit, isLoading }) => {
	const [credentials, setCredentials] = useState({
		username: '',
		password: ''
	})
	const [rememberMe, setRememberMe] = useState(false)

	const handleChange = e => {
		const { name, value } = e.target
		setCredentials(prev => ({
			...prev,
			[name]: value
		}))
	}

	const handleSubmit = e => {
		e.preventDefault()
		if (credentials.username && credentials.password) {
			onSubmit(credentials)
		}
	}

	return (
		<form className='login-form' onSubmit={handleSubmit}>
			<div className='form-group'>
				<Input
					label='Логин или email'
					type='text'
					name='username'
					value={credentials.username}
					onChange={handleChange}
					placeholder='Введите ваш логин'
					icon={
						<svg
							width='20'
							height='20'
							viewBox='0 0 20 20'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M10 10C12.2091 10 14 8.20914 14 6C14 3.79086 12.2091 2 10 2C7.79086 2 6 3.79086 6 6C6 8.20914 7.79086 10 10 10Z'
								stroke='#6B7280'
								strokeWidth='1.5'
							/>
							<path
								d='M16 18V16C16 13.7909 14.2091 12 12 12H8C5.79086 12 4 13.7909 4 16V18'
								stroke='#6B7280'
								strokeWidth='1.5'
							/>
						</svg>
					}
					required
				/>
			</div>

			<div className='form-group'>
				<Input
					label='Пароль'
					type='password'
					name='password'
					value={credentials.password}
					onChange={handleChange}
					placeholder='Введите ваш пароль'
					icon={
						<svg
							width='20'
							height='20'
							viewBox='0 0 20 20'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<rect
								x='3'
								y='9'
								width='14'
								height='8'
								rx='2'
								stroke='#6B7280'
								strokeWidth='1.5'
							/>
							<path
								d='M6 9V6C6 3.79086 7.79086 2 10 2C12.2091 2 14 3.79086 14 6V9'
								stroke='#6B7280'
								strokeWidth='1.5'
							/>
							<circle cx='10' cy='13' r='1' fill='#6B7280' />
						</svg>
					}
					required
				/>
			</div>

			<div className='form-options'>
				<label className='checkbox-container'>
					<input
						type='checkbox'
						checked={rememberMe}
						onChange={() => setRememberMe(!rememberMe)}
					/>
					<span className='checkmark'></span>
					Запомнить меня
				</label>

				<a href='#' className='forgot-password'>
					Забыли пароль?
				</a>
			</div>

			<Button type='submit' variant='primary' fullWidth isLoading={isLoading}>
				Войти в систему
			</Button>

			<div className='divider'>
				<span>или</span>
			</div>

			<Button
				type='button'
				variant='outline'
				fullWidth
				onClick={() => console.log('SSO login')}>
				<svg
					width='20'
					height='20'
					viewBox='0 0 20 20'
					fill='none'
					xmlns='http://www.w3.org/2000/svg'>
					<path
						d='M10 2C5.58172 2 2 5.58172 2 10C2 14.4183 5.58172 18 10 18C14.4183 18 18 14.4183 18 10C18 5.58172 14.4183 2 10 2Z'
						stroke='currentColor'
						strokeWidth='1.5'
					/>
					<path
						d='M13 7C13.5523 7 14 6.55228 14 6C14 5.44772 13.5523 5 13 5C12.4477 5 12 5.44772 12 6C12 6.55228 12.4477 7 13 7Z'
						fill='currentColor'
					/>
					<path
						d='M10 13C8.34315 13 7 11.6569 7 10C7 8.34315 8.34315 7 10 7C11.6569 7 13 8.34315 13 10C13 11.6569 11.6569 13 10 13Z'
						stroke='currentColor'
						strokeWidth='1.5'
					/>
				</svg>
				Войти через корпоративный аккаунт
			</Button>
		</form>
	)
}

export default LoginForm
