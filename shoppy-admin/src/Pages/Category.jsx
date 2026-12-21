
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../Pages/CSS/Category.css'
import DashboardLayout from '../Components/DashboardLayout'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Category = () => {

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [categoryName, setCategoryName] = useState('')
    const [categories, setCategories] = useState([])
    const [image, setImage] = useState(null)
    const [category, setCategory] = useState([])

    // Open Modal
    const openModal = () => {
        setIsModalOpen(true)
    }

    // Close Modal
    const closeModal = () => {
        setIsModalOpen(false)
        setCategoryName('')
        setImage(null)
    }
    // Add Category API
    const handleAddCategory = async () => {
        if (!categoryName.trim()) {
            alert('Please enter category name')
            return
        }
        if (!image) {
            alert('Please select category image')
            return
        }

        try {

            const formData = new FormData()

            formData.append('categoryName', categoryName)
            formData.append('image', image)

            const res = await axios.post(
                `${API_URL}/api/category/add`,
                formData,
                {
                    headers: {
                        'Authorization': localStorage.getItem('token')
                    }
                }
            )

            console.log(res.data)
            alert('Category added successfully!')
            await fetchCategory()

            // Reset Form
            setCategoryName('')
            setImage(null)

            // Close Modal
            setIsModalOpen(false)

        } catch (error) {
            console.log(error.response?.data || error.message)
        }
    }

    // Active / Inactive
    const toggleStatus = (id) => {
        setCategories(
            categories.map((item) =>
                item.id === id
                    ? { ...item, status: !item.status }
                    : item
            )
        )

    }
    const handleDeleteCategory = async (id) => {
        if (!window.confirm('Delete this category?')) return
        try {
            await axios.delete(`${API_URL}/api/category/delete/${id}`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            await fetchCategory()
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete category')
        }
    }

    const fetchCategory = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/category/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }

            })
            console.log(res);
            setCategory(res.data.category);

        } catch (error) {
            console.log(error)

        }
    }
    useEffect(() => {
        if (!localStorage.getItem('token')) {
            window.location.href = '/'
        }
        else {
            fetchCategory()
        }

    }, [])

    return (
        <DashboardLayout>

            <div className="category-page">

                {/* Header */}
                <div className="category-header">

                    <div>
                        <h2>All Categories</h2>
                        <p>Manage your product categories</p>
                    </div>
                    <button className="add-category-btn" onClick={openModal} >+ Add Category </button>
                </div>

                {/* Category Cards (Phone-Friendly) */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {category.length > 0 ? (
                        category.map((item, index) => (
                            <div
                                key={item._id || index}
                                style={{
                                    background: '#EAE5D8',
                                    border: '1px solid #D8D0BD',
                                    borderRadius: 12,
                                    padding: 12,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 12
                                }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.categoryName}
                                    style={{
                                        width: 56,
                                        height: 56,
                                        objectFit: 'cover',
                                        borderRadius: 10,
                                        border: '1px solid #D8D0BD',
                                        flexShrink: 0
                                    }}
                                />
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: 14, color: '#303B2D' }}>
                                        {index + 1}. {item.categoryName}
                                    </div>
                                    <div style={{ fontSize: 12, color: '#625F52' }}>
                                        /{item.slug}
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteCategory(item._id)}
                                    style={{
                                        background: '#46533D',
                                        color: '#F4F0E5',
                                        border: 'none',
                                        padding: '6px 10px',
                                        borderRadius: 7,
                                        fontSize: 12,
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        flexShrink: 0
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        ))
                    ) : (
                        <div style={{ textAlign: 'center', padding: 24, background: '#EAE5D8', borderRadius: 12, color: '#625F52' }}>
                            No categories added yet
                        </div>
                    )}
                </div>

                {/* Modal */}
                {isModalOpen && (

                    <div className="modal-overlay">

                        <div className="category-modal">

                            {/* Modal Header */}
                            <div className="modal-header">

                                <h3>Add New Category</h3>

                                <button
                                    className="close-btn"
                                    onClick={closeModal}
                                >
                                    &times;
                                </button>

                            </div>

                            {/* Modal Body */}
                            <div className="modal-body">

                                <label>Category Name</label>

                                <input
                                    type="text"
                                    placeholder="Enter category name"
                                    value={categoryName}
                                    onChange={(e) =>
                                        setCategoryName(e.target.value)
                                    }
                                />

                                <label>Category Image</label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        setImage(e.target.files[0])
                                    }
                                />

                            </div>

                            {/* Modal Footer */}
                            <div className="modal-footer">

                                <button
                                    className="cancel-btn"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="save-btn"
                                    onClick={handleAddCategory}
                                >
                                    Save Category
                                </button>

                            </div>

                        </div>

                    </div>

                )}

            </div>

        </DashboardLayout>
    )
}

export default Category
