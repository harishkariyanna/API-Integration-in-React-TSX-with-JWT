import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PostDoctors } from '../api/doctorapi'
import type { CreateDoctorDto } from '../../types/hospital'
import Navbar from '../components/Navbar'
import './CreateDoctor.css'

const CreateDoctor = () => {
    const [name, setName] = useState('')
    const [specialization, setSpecialization] = useState('')
    const [hospitalId, setHospitalId] = useState('')
    const navigate = useNavigate()

    const payload: CreateDoctorDto = {
        name: name,
        specialization: specialization,
        hospitalId: hospitalId,
    }

    async function handleCreateDoctor() {
        await PostDoctors(payload).then(() => {
            navigate('/admin/doctors')
        })
    }

    return (
        <>
            <Navbar />
            <div className="create-doctor-container">
                <div className="create-doctor-card">
                    <h1 className="create-doctor-title">Add New Doctor</h1>
                    <form>
                        <div className="form-group">
                            <label className="form-label">Name</label>
                            <input 
                                className="form-input" 
                                value={name} 
                                onChange={(e) => setName(e.target.value)} 
                                placeholder="Enter doctor's name"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Specialization</label>
                            <input 
                                className="form-input" 
                                value={specialization} 
                                onChange={(e) => setSpecialization(e.target.value)} 
                                placeholder="Enter specialization"
                            />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Hospital ID</label>
                            <input 
                                className="form-input" 
                                value={hospitalId} 
                                onChange={(e) => setHospitalId(e.target.value)} 
                                placeholder="Enter hospital ID"
                            />
                        </div>
                        <button type="button" className="create-btn" onClick={handleCreateDoctor}>
                            Add Doctor
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CreateDoctor