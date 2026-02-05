import { useState } from 'react'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Tabs from '../components/ui/Tabs'
import StatsCards from '../components/Dashboard/StatsCards'
import DocumentList from '../components/Dashboard/DocumentList'
import RecentActivity from '../components/Dashboard/RecentActivity'
import AddDocumentModal from '../components/Dashboard/AddDocumentModal'
import '../styles/dashboard.css'

const DashboardPage = ({ onLogout }) => {
	const [activeTab, setActiveTab] = useState('all')
	const [showAddModal, setShowAddModal] = useState(false)
	const [searchQuery, setSearchQuery] = useState('')

	// Моковые данные
	const [documents, setDocuments] = useState([
		{
			id: 1,
			title: 'Отчет о продажах Q1 2023',
			type: 'Отчет',
			status: 'approved',
			author: 'Иван Петров',
			date: '2023-10-15',
			size: '2.4 MB',
			format: 'pdf'
		},
		{
			id: 2,
			title: 'Договор с поставщиком',
			type: 'Договор',
			status: 'pending',
			author: 'Мария Сидорова',
			date: '2023-10-14',
			size: '1.8 MB',
			format: 'docx'
		},
		{
			id: 3,
			title: 'Техническое задание проекта',
			type: 'ТЗ',
			status: 'rejected',
			author: 'Алексей Иванов',
			date: '2023-10-13',
			size: '3.2 MB',
			format: 'pdf'
		},
		{
			id: 4,
			title: 'Финансовый план на 2024',
			type: 'План',
			status: 'approved',
			author: 'Ольга Васильева',
			date: '2023-10-12',
			size: '4.1 MB',
			format: 'xlsx'
		},
		{
			id: 5,
			title: 'Политика безопасности',
			type: 'Политика',
			status: 'pending',
			author: 'Дмитрий Смирнов',
			date: '2023-10-11',
			size: '1.5 MB',
			format: 'pdf'
		}
	])

	const handleAddDocument = newDocument => {
		const doc = {
			id: documents.length + 1,
			...newDocument,
			date: new Date().toISOString().split('T')[0],
			status: 'pending',
			author: 'Вы'
		}
		setDocuments([doc, ...documents])
		setShowAddModal(false)
	}

	const handleDownload = id => {
		const doc = documents.find(d => d.id === id)
		alert(`Скачивание документа: ${doc.title}`)
		// В реальном приложении здесь будет запрос на сервер
	}

	const handleDelete = id => {
		if (window.confirm('Вы уверены, что хотите удалить этот документ?')) {
			setDocuments(documents.filter(doc => doc.id !== id))
		}
	}

	const handleApprove = id => {
		setDocuments(
			documents.map(doc =>
				doc.id === id ? { ...doc, status: 'approved' } : doc
			)
		)
	}

	const handleReject = id => {
		setDocuments(
			documents.map(doc =>
				doc.id === id ? { ...doc, status: 'rejected' } : doc
			)
		)
	}

	const filteredDocuments = documents.filter(doc => {
		const matchesSearch =
			doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			doc.author.toLowerCase().includes(searchQuery.toLowerCase())
		const matchesTab = activeTab === 'all' || doc.status === activeTab
		return matchesSearch && matchesTab
	})

	const tabs = [
		{ id: 'all', label: 'Все документы', count: documents.length },
		{
			id: 'pending',
			label: 'На согласовании',
			count: documents.filter(d => d.status === 'pending').length
		},
		{
			id: 'approved',
			label: 'Утвержденные',
			count: documents.filter(d => d.status === 'approved').length
		},
		{
			id: 'rejected',
			label: 'Отклоненные',
			count: documents.filter(d => d.status === 'rejected').length
		}
	]

	return (
		<div className='dashboard'>
			{/* Header */}
			<Card className='dashboard-header' shadow='medium'>
				<div className='header-content'>
					<div>
						<h1>Документооборот предприятия</h1>
						<p className='subtitle'>Добро пожаловать, Администратор!</p>
					</div>
					<div className='header-actions'>
						<Button variant='outline' onClick={() => setShowAddModal(true)}>
							<svg
								width='20'
								height='20'
								viewBox='0 0 20 20'
								fill='none'
								xmlns='http://www.w3.org/2000/svg'>
								<path
									d='M10 4V16M4 10H16'
									stroke='currentColor'
									strokeWidth='2'
									strokeLinecap='round'
								/>
							</svg>
							Добавить документ
						</Button>
						<Button variant='outline' onClick={onLogout}>
							Выйти
						</Button>
					</div>
				</div>

				<div className='search-container'>
					<div className='search-input-wrapper'>
						<svg
							width='20'
							height='20'
							viewBox='0 0 20 20'
							fill='none'
							xmlns='http://www.w3.org/2000/svg'>
							<path
								d='M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z'
								stroke='#9CA3AF'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
							<path
								d='M19 19L14.65 14.65'
								stroke='#9CA3AF'
								strokeWidth='2'
								strokeLinecap='round'
								strokeLinejoin='round'
							/>
						</svg>
						<input
							type='text'
							placeholder='Поиск документов...'
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							className='search-input'
						/>
						{searchQuery && (
							<button
								className='clear-search'
								onClick={() => setSearchQuery('')}>
								✕
							</button>
						)}
					</div>
				</div>
			</Card>

			{/* Статистика */}
			<StatsCards documents={documents} />

			{/* Основной контент */}
			<div className='dashboard-content'>
				<div className='content-main'>
					<Card className='documents-section' padding='24px'>
						<div className='section-header'>
							<h2>Документы</h2>
							<div className='section-actions'>
								<Button
									variant='outline'
									size='small'
									onClick={() =>
										setDocuments(
											[...documents].sort(
												(a, b) => new Date(b.date) - new Date(a.date)
											)
										)
									}>
									По дате
								</Button>
								<Button
									variant='outline'
									size='small'
									onClick={() =>
										setDocuments(
											[...documents].sort((a, b) =>
												a.title.localeCompare(b.title)
											)
										)
									}>
									По названию
								</Button>
							</div>
						</div>

						<Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

						<DocumentList
							documents={filteredDocuments}
							onDownload={handleDownload}
							onDelete={handleDelete}
							onApprove={handleApprove}
							onReject={handleReject}
						/>

						{filteredDocuments.length === 0 && (
							<div className='empty-state'>
								<svg
									width='64'
									height='64'
									viewBox='0 0 64 64'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'>
									<path
										d='M42.6667 56H21.3333C17.6514 56 14.6667 53.0153 14.6667 49.3333V14.6667C14.6667 10.9848 17.6514 8 21.3333 8H34.6667L49.3333 22.6667V49.3333C49.3333 53.0153 46.3486 56 42.6667 56Z'
										stroke='#D1D5DB'
										strokeWidth='3'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M34.6667 8V22.6667H49.3333'
										stroke='#D1D5DB'
										strokeWidth='3'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M26.6667 34.6667H37.3333'
										stroke='#D1D5DB'
										strokeWidth='3'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M26.6667 42.6667H37.3333'
										stroke='#D1D5DB'
										strokeWidth='3'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
								</svg>
								<h3>Документы не найдены</h3>
								<p>
									Попробуйте изменить поисковый запрос или добавьте новый
									документ
								</p>
								<Button variant='primary' onClick={() => setShowAddModal(true)}>
									Добавить документ
								</Button>
							</div>
						)}
					</Card>
				</div>

				<div className='content-sidebar'>
					<RecentActivity documents={documents} />

					<Card className='quick-actions' padding='24px'>
						<h3>Быстрые действия</h3>
						<div className='actions-list'>
							<button
								className='action-btn'
								onClick={() => setShowAddModal(true)}>
								<span className='action-icon'>📄</span>
								<span>Новый документ</span>
							</button>
							<button
								className='action-btn'
								onClick={() => alert('Функция в разработке')}>
								<span className='action-icon'>📤</span>
								<span>Массовая загрузка</span>
							</button>
							<button
								className='action-btn'
								onClick={() => alert('Функция в разработке')}>
								<span className='action-icon'>📊</span>
								<span>Создать отчет</span>
							</button>
							<button
								className='action-btn'
								onClick={() => alert('Функция в разработке')}>
								<span className='action-icon'>👥</span>
								<span>Назначить права</span>
							</button>
						</div>
					</Card>

					<Card className='storage-info' padding='24px'>
						<h3>Использование хранилища</h3>
						<div className='storage-progress'>
							<div className='progress-bar'>
								<div className='progress-fill' style={{ width: '65%' }}></div>
							</div>
							<div className='storage-stats'>
								<span>15.2 GB из 25 GB использовано</span>
								<span className='percentage'>65%</span>
							</div>
						</div>
						<p className='storage-hint'>
							Удалите ненужные документы для освобождения места
						</p>
					</Card>
				</div>
			</div>

			{/* Модальное окно добавления документа */}
			{showAddModal && (
				<AddDocumentModal
					onClose={() => setShowAddModal(false)}
					onSubmit={handleAddDocument}
				/>
			)}
		</div>
	)
}

export default DashboardPage
