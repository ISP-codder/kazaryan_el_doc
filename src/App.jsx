import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import './styles/main.css'

function App() {
	const [isLoggedIn, setIsLoggedIn] = useState(false)

	const handleLogin = credentials => {
		// В будущем здесь будет интеграция с бэкендом
		console.log('Login attempt with:', credentials)
		// Имитация успешного входа
		if (credentials.username && credentials.password) {
			setIsLoggedIn(true)
		}
	}

	const handleLogout = () => {
		setIsLoggedIn(false)
	}

	return (
		<div className='app'>
			{isLoggedIn ? (
				<DashboardPage onLogout={handleLogout} />
			) : (
				<LoginPage onLogin={handleLogin} />
			)}
		</div>
	)
}

export default App
