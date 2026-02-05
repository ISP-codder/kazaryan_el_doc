import { useState } from 'react'
import Modal from '../ui/Modal'
import Button from '../ui/Button'
import Input from '../ui/Input'

const AddDocumentModal = ({ onClose, onSubmit }) => {
	const [formData, setFormData] = useState({
		title: '',
		type: 'Договор',
		format: 'pdf',
		description: ''
	})

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({
			...prev,
			[name]: value
		}))
	}

	const handleSubmit = e => {
		e.preventDefault()
		if (formData.title.trim()) {
			onSubmit({
				...formData,
				size: `${(Math.random() * 5).toFixed(1)} MB`
			})
		}
	}

	const documentTypes = [
		'Договор',
		'Отчет',
		'ТЗ',
		'План',
		'Политика',
		'Инструкция',
		'Приказ'
	]
	const fileFormats = ['pdf', 'docx', 'xlsx', 'pptx', 'txt']

	return (
		<Modal isOpen={true} onClose={onClose} title='Добавить новый документ'>
			<form onSubmit={handleSubmit}>
				<div className='form-group'>
					<Input
						label='Название документа'
						name='title'
						value={formData.title}
						onChange={handleChange}
						placeholder='Введите название документа'
						required
					/>
				</div>

				<div className='form-row'>
					<div className='form-group'>
						<label className='input-label'>Тип документа</label>
						<select
							name='type'
							value={formData.type}
							onChange={handleChange}
							className='select-field'>
							{documentTypes.map(type => (
								<option key={type} value={type}>
									{type}
								</option>
							))}
						</select>
					</div>

					<div className='form-group'>
						<label className='input-label'>Формат файла</label>
						<select
							name='format'
							value={formData.format}
							onChange={handleChange}
							className='select-field'>
							{fileFormats.map(format => (
								<option key={format} value={format}>
									.{format}
								</option>
							))}
						</select>
					</div>
				</div>

				<div className='form-group'>
					<label className='input-label'>Описание (необязательно)</label>
					<textarea
						name='description'
						value={formData.description}
						onChange={handleChange}
						placeholder='Добавьте описание документа'
						className='textarea-field'
						rows='3'
					/>
				</div>

				<div className='form-group'>
					<label className='input-label'>Загрузить файл</label>
					<div className='file-upload'>
						<label className='file-upload-label'>
							<input
								type='file'
								className='file-input'
								onChange={e => console.log('File selected:', e.target.files[0])}
							/>
							<div className='file-upload-content'>
								<svg
									width='24'
									height='24'
									viewBox='0 0 24 24'
									fill='none'
									xmlns='http://www.w3.org/2000/svg'>
									<path
										d='M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15'
										stroke='#4F46E5'
										strokeWidth='2'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M17 8L12 3L7 8'
										stroke='#4F46E5'
										strokeWidth='2'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
									<path
										d='M12 3V15'
										stroke='#4F46E5'
										strokeWidth='2'
										strokeLinecap='round'
										strokeLinejoin='round'
									/>
								</svg>
								<span>Нажмите для загрузки файла</span>
								<p className='file-hint'>
									Поддерживаются PDF, DOC, XLS до 25MB
								</p>
							</div>
						</label>
					</div>
				</div>

				<div className='modal-actions'>
					<Button type='button' variant='outline' onClick={onClose}>
						Отмена
					</Button>
					<Button type='submit' variant='primary'>
						Добавить документ
					</Button>
				</div>
			</form>
		</Modal>
	)
}

export default AddDocumentModal
