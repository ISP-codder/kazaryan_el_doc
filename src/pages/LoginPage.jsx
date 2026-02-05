import { useState } from 'react'
import LoginHeader from '../components/Login/LoginHeader'
import LoginForm from '../components/Login/LoginForm'
import LoginFooter from '../components/Login/LoginFooter'
import '../styles/login.css'

const LoginPage = ({ onLogin }) => {
	const [isLoading, setIsLoading] = useState(false)

	const handleSubmit = async credentials => {
		setIsLoading(true)
		// Имитация задержки сети
		await new Promise(resolve => setTimeout(resolve, 800))
		onLogin(credentials)
		setIsLoading(false)
	}

	return (
		<div className='login-page'>
			<div className='login-container'>
				<LoginHeader />
				<LoginForm onSubmit={handleSubmit} isLoading={isLoading} />
				<LoginFooter />
			</div>

			{/* Декоративные элементы для красивого дизайна */}
			<div className='bg-decoration'>
				<div className='circle circle-1'></div>
				<div className='circle circle-2'></div>
				<div className='circle circle-3'></div>
				<div className='line line-1'></div>
				<div className='line line-2'></div>
			</div>
		</div>
	)
}

export default LoginPage
