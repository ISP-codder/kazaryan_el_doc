import DocumentCard from './DocumentCard'

const DocumentList = ({
	documents,
	onDownload,
	onDelete,
	onApprove,
	onReject
}) => {
	return (
		<div className='document-list'>
			{documents.map(doc => (
				<DocumentCard
					key={doc.id}
					document={doc}
					onDownload={onDownload}
					onDelete={onDelete}
					onApprove={onApprove}
					onReject={onReject}
				/>
			))}
		</div>
	)
}

export default DocumentList
