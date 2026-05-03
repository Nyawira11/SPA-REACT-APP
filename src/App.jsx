import { useState } from 'react'
import Header from './components/Header'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import AddProjectForm from './components/AddProjectForm'
import './App.css'

const initialProjects = [
  {
    id: 1,
    title: 'E-Commerce Website',
    description: 'A fully responsive online store with cart and payment integration.',
    category: 'Web Design',
    image: 'https://placehold.co/400x250/4f46e5/ffffff?text=E-Commerce'
  },
  {
    id: 2,
    title: 'Mobile Banking App',
    description: 'A secure and intuitive mobile banking application for iOS and Android.',
    category: 'Mobile App',
    image: 'https://placehold.co/400x250/7c3aed/ffffff?text=Banking+App'
  },
  {
    id: 3,
    title: 'Brand Identity Design',
    description: 'Complete brand identity package including logo, colors, and typography.',
    category: 'Branding',
    image: 'https://placehold.co/400x250/db2777/ffffff?text=Branding'
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'A modern portfolio website for a freelance photographer.',
    category: 'Web Design',
    image: 'https://placehold.co/400x250/059669/ffffff?text=Portfolio'
  }
]

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchQuery, setSearchQuery] = useState('')
  const [showForm, setShowForm] = useState(false)

  const filteredProjects = projects.filter(project =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.category.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleAddProject = (newProject) => {
    setProjects([...projects, { ...newProject, id: Date.now() }])
    setShowForm(false)
  }

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="controls">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          <button className="add-btn" onClick={() => setShowForm(!showForm)}>
            {showForm ? '✕ Cancel' : '+ Add Project'}
          </button>
        </div>
        {showForm && <AddProjectForm onAddProject={handleAddProject} />}
        <ProjectList projects={filteredProjects} />
      </main>
    </div>
  )
}

export default App