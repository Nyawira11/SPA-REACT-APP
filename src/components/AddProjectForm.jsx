import { useState } from 'react'

function AddProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    image: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.description || !formData.category) {
      alert('Please fill in all required fields!')
      return
    }
    onAddProject({
      ...formData,
      image: formData.image || `https://placehold.co/400x250/4f46e5/ffffff?text=${formData.title}`
    })
    setFormData({ title: '', description: '', category: '', image: '' })
  }

  return (
    <div className="form-container">
      <h2 className="form-title">Add New Project</h2>
      <div className="form">
        <div className="form-group">
          <label>Project Title *</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter project title"
          />
        </div>
        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter project description"
            rows="3"
          />
        </div>
        <div className="form-group">
          <label>Category *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select a category</option>
            <option value="Web Design">Web Design</option>
            <option value="Mobile App">Mobile App</option>
            <option value="Branding">Branding</option>
            <option value="UI/UX Design">UI/UX Design</option>
            <option value="Photography">Photography</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="form-group">
          <label>Image URL (optional)</label>
          <input
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>
        <button className="submit-btn" onClick={handleSubmit}>
          + Add Project
        </button>
      </div>
    </div>
  )
}

export default AddProjectForm
