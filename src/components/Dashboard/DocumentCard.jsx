import Card from '../ui/Card'
import Button from '../ui/Button'

const DocumentCard = ({
	document,
	onDownload,
	onDelete,
	onApprove,
	onReject
}) => {
	const getStatusColor = status => {
		switch (status) {
			case 'approved':
				return '#10B981'
			case 'pending':
				return '#F59E0B'
			case 'rejected':
				return '#EF4444'
			default:
				return '#6B7280'
		}
	}

	const getStatusText = status => {
		switch (status) {
			case 'approved':
				return 'Утвержден'
			case 'pending':
				return 'На согласовании'
			case 'rejected':
				return 'Отклонен'
			default:
				return 'Неизвестно'
		}
	}

	const getFileIcon = format => {
		switch (format) {
			case 'pdf':
				return '📕'
			case 'docx':
				return '📘'
			case 'xlsx':
				return '📗'
			default:
				return '📄'
		}
	}

	return (
		<Card className='document-card' hover>
			<div className='document-header'>
				<div className='file-icon'>{getFileIcon(document.format)}</div>
				<div className='document-info'>
					<h4>{document.title}</h4>
					<div className='document-meta'>
						<span className='document-type'>{document.type}</span>
						<span>•</span>
						<span className='document-author'>{document.author}</span>
						<span>•</span>
						<span className='document-date'>{document.date}</span>
						<span>•</span>
						<span className='document-size'>{document.size}</span>
					</div>
				</div>
				<div
					className='document-status'
					style={{
						background: `${getStatusColor(document.status)}20`,
						color: getStatusColor(document.status),
						border: `1px solid ${getStatusColor(document.status)}40`
					}}>
					{getStatusText(document.status)}
				</div>
			</div>

			<div className='document-actions'>
				<Button
					variant='text'
					size='small'
					onClick={() => onDownload(document.id)}>
					<svg
						width='16'
						height='16'
						viewBox='0 0 16 16'
						fill='none'
						xmlns='http://www.w3.org/2000/svg'>
						<path
							d='M14 10V12.6667C14 13.0203 13.8595 13.3594 13.6095 13.6095C13.3594 13.8595 13.0203 14 12.6667 14H3.33333C2.97971 14 2.64057 13.8595 2.39052 13.6095C2.14048 13.3594 2 13.0203 2 12.6667V10'
							stroke='currentColor'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
						<path
							d='M4.66675 6.66667L8.00008 10L11.3334 6.66667'
							stroke='currentColor'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
						<path
							d='M8 10V2'
							stroke='currentColor'
							strokeWidth='1.5'
							strokeLinecap='round'
							strokeLinejoin='round'
						/>
					</svg>
					Скачать
				</Button>

				{document.status === 'pending' && (
					<>
						<Button
							variant='text'
							size='small'
							onClick={() => onApprove(document.id)}
							style={{ color: '#10B981' }}>
							✅ Утвердить
						</Button>
						<Button
							variant='text'
							size='small'
							onClick={() => onReject(document.id)}
							style={{ color: '#EF4444' }}>
							❌ Отклонить
						</Button>
					</>
				)}

				<Button
					variant='text'
					size='small'
					onClick={() => onDelete(document.id)}
					style={{ color: '#EF4444', marginLeft: 'auto' }}>
					Удалить
				</Button>
			</div>
		</Card>
	)
}

export default DocumentCard
