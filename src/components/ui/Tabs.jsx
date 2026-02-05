const Tabs = ({ tabs, activeTab, onChange }) => {
	return (
		<div className='tabs'>
			{tabs.map(tab => (
				<button
					key={tab.id}
					className={`tab ${activeTab === tab.id ? 'active' : ''}`}
					onClick={() => onChange(tab.id)}>
					<span>{tab.label}</span>
					{tab.count > 0 && <span className='tab-count'>{tab.count}</span>}
				</button>
			))}
		</div>
	)
}

export default Tabs
