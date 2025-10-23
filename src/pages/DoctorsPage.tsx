import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getDoctors, deleteDoctor } from '../api/hospital.api'
import type { GetDoctor } from '../../types/hospital'
import Navbar from '../components/Navbar'
import { tokenstore } from '../auth/tokenstore'
import './DoctorsPage.css'

const DoctorsPage = () => {
    const [doctors, setDoctors] = useState<GetDoctor[]>([])
    const navigate = useNavigate()
    const role = tokenstore.getRole()

    useEffect(() => {
        loadDoctors()
    }, [])

    const loadDoctors = async () => {
        try {
            const data = await getDoctors()
            setDoctors(data)
        } catch (error) {
            console.error('Error loading doctors:', error)
        }
    }

    const handleAddDoctor = () => {
        navigate('/admin/doctorpost')
    }

    const handleEdit = (doctor: GetDoctor) => {
        navigate('/admin/doctorupdate', { state: { doctor } })
    }

    const handleDelete = async (id: string) => {
        try {
            await deleteDoctor(id)
            loadDoctors()
        } catch (error) {
            console.error('Error deleting doctor:', error)
        }
    }

    return (
        <>
            <Navbar />
            <div className="doctors-page">
            <div className="doctors-container">
                <div className="doctors-header">
                    <h1 className="doctors-title">Doctors Management</h1>
                    {role === 'Admin' && (
                        <button className="add-doctor-btn" onClick={handleAddDoctor}>
                            + Add Doctor
                        </button>
                    )}
                </div>

                <div className="doctors-table-container">
                    <table className="doctors-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Specialization</th>
                                <th>Hospital ID</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {doctors.map(doctor => (
                                <tr key={doctor.doctorId}>
                                    <td>{doctor.doctorId}</td>
                                    <td>{doctor.name}</td>
                                    <td>{doctor.specialization}</td>
                                    <td>{doctor.hospitalId}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button 
                                                className="action-btn edit-btn"
                                                onClick={() => handleEdit(doctor)}
                                            >
                                                Edit
                                            </button>
                                            {role === 'Admin' && (
                                                <button 
                                                    className="action-btn delete-btn"
                                                    onClick={() => handleDelete(doctor.doctorId)}
                                                >
                                                    Delete
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            </div>
        </>
    )
}

export default DoctorsPage