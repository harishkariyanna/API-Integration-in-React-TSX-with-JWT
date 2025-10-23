import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { UpdateDoctor as UpdateDoctorAPI } from '../api/doctorapi'
import type { UpdateDoctorDto } from '../../types/hospital'
import Navbar from '../components/Navbar'
import './UpdateDoctor.css'

const UpdateDoctor = () => {
    const [id, setId] = useState('')
    const [name, setName] = useState('')
    const [specialization, setSpecialization] = useState('')
    const [hospitalId, setHospitalId] = useState('')
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const location = useLocation()

    useEffect(() => {
        if (location.state?.doctor) {
            const doctor = location.state.doctor
            setId(doctor.doctorId)
            setName(doctor.name)
            setSpecialization(doctor.specialization)
            setHospitalId(doctor.hospitalId)
        }
    }, [location.state])

    const payload: UpdateDoctorDto = {
        name: name,
        specialization: specialization,
        hospitalId: hospitalId,
    }

    async function handleUpdateDoctor() {
        try {
            const data = await UpdateDoctorAPI(id, payload)
            setMessage(`Doctor "${data.name}" updated successfully!`)
            setId(''); setName(''); setSpecialization(''); setHospitalId('')
            navigate('/admin/doctors')
        } catch {
            setMessage('Failed to update doctor. Please check the ID or try again.')
        }
    }

    return (
        <>
            <Navbar />
            <div className="update-doctor-container">
                <div className="update-doctor-card">
                    <h1 className="update-doctor-title">Update Doctor</h1>
                    <form>
                        <div className="form-group">
                            <label className="form-label">Doctor ID</label>
                            <input 
                                className="form-input" 
                                value={id} 
                                onChange={(e) => setId(e.target.value)} 
                                disabled 
                            />
                        </div>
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
                        <button type="button" className="update-btn" onClick={handleUpdateDoctor}>
                            Update Doctor
                        </button>
                        {message && (
                            <div className={message.includes('successfully') ? 'success-message' : 'error-message'}>
                                {message}
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </>
    )
}

export default UpdateDoctor