import Card from '../ui/Card'

const StatsCards = ({ documents }) => {
	const stats = {
		total: documents.length,
		pending: documents.filter(d => d.status === 'pending').length,
		approved: documents.filter(d => d.status === 'approved').length,
		storage: '15.2 GB'
	}

	return (
		<div className='stats-cards'>
			<Card className='stat-card' hover>
				<div className='stat-content'>
					<div className='stat-icon' style={{ background: '#E0E7FF' }}>
						📁
					</div>
					<div>
						<h3>Всего документов</h3>
						<p className='stat-value'>{stats.total}</p>
					</div>
				</div>
			</Card>

			<Card className='stat-card' hover>
				<div className='stat-content'>
					<div className='stat-icon' style={{ background: '#FEF3C7' }}>
						⏳
					</div>
					<div>
						<h3>На согласовании</h3>
						<p className='stat-value'>{stats.pending}</p>
					</div>
				</div>
			</Card>

			<Card className='stat-card' hover>
				<div className='stat-content'>
					<div className='stat-icon' style={{ background: '#D1FAE5' }}>
						✅
					</div>
					<div>
						<h3>Утверждено</h3>
						<p className='stat-value'>{stats.approved}</p>
					</div>
				</div>
			</Card>

			<Card className='stat-card' hover>
				<div className='stat-content'>
					<div className='stat-icon' style={{ background: '#F3E8FF' }}>
						💾
					</div>
					<div>
						<h3>Использовано</h3>
						<p className='stat-value'>{stats.storage}</p>
					</div>
				</div>
			</Card>
		</div>
	)
}

export default StatsCards
