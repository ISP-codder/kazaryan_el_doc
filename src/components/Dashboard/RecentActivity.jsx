import Card from '../ui/Card'

const RecentActivity = ({ documents }) => {
	const recentDocs = [...documents]
		.sort((a, b) => new Date(b.date) - new Date(a.date))
		.slice(0, 5)

	const getActivityIcon = status => {
		switch (status) {
			case 'approved':
				return '✅'
			case 'pending':
				return '🔄'
			case 'rejected':
				return '❌'
			default:
				return '📄'
		}
	}

	const getActivityText = doc => {
		switch (doc.status) {
			case 'approved':
				return `Документ "${doc.title}" утвержден`
			case 'pending':
				return `Документ "${doc.title}" отправлен на согласование`
			case 'rejected':
				return `Документ "${doc.title}" отклонен`
			default:
				return `Документ "${doc.title}" создан`
		}
	}

	return (
		<Card className='recent-activity' padding='24px'>
			<h3>Последние действия</h3>
			<div className='activity-list'>
				{recentDocs.map(doc => (
					<div key={doc.id} className='activity-item'>
						<div className='activity-icon'>{getActivityIcon(doc.status)}</div>
						<div className='activity-content'>
							<p className='activity-text'>{getActivityText(doc)}</p>
							<span className='activity-time'>{doc.date}</span>
						</div>
					</div>
				))}
			</div>
			{recentDocs.length === 0 && (
				<p className='empty-text'>Нет последних действий</p>
			)}
		</Card>
	)
}

export default RecentActivity
