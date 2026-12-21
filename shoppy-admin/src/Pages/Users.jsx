import React, { useEffect, useState } from 'react'
import DashboardLayout from '../Components/DashboardLayout'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Users = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchUsers = async () => {
        try {
            setLoading(true)
            const res = await axios.get(`${API_URL}/api/user/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            setUsers(res.data.data || [])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <DashboardLayout>
            <div style={{ padding: '10px 0' }}>
                <h2 style={{ color: '#303B2D', marginBottom: 6 }}>Registered Users</h2>
                <p style={{ color: '#625F52', marginBottom: 20 }}>All customers and admin accounts</p>

                {loading ? (
                    <p>Loading users...</p>
                ) : users.length === 0 ? (
                    <p>No users found.</p>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        {users.map((u, idx) => (
                            <div
                                key={u._id}
                                style={{
                                    background: '#EAE5D8',
                                    border: '1px solid #D8D0BD',
                                    borderRadius: 12,
                                    padding: 12,
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: 10
                                }}
                            >
                                <div style={{ minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: 14, color: '#303B2D' }}>
                                        {idx + 1}. {u.name}
                                    </div>
                                    <div style={{ fontSize: 12, color: '#625F52', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {u.email}
                                    </div>
                                    <div style={{ fontSize: 11, color: '#625F52' }}>
                                        {u.phone || 'N/A'}
                                    </div>
                                </div>
                                <span style={{
                                    background: u.role === 'admin' ? '#46533D' : '#B5A078',
                                    color: '#F4F0E5',
                                    padding: '4px 10px',
                                    borderRadius: 999,
                                    fontSize: 11,
                                    fontWeight: 700,
                                    flexShrink: 0
                                }}>
                                    {u.role}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </DashboardLayout>
    )
}

export default Users
