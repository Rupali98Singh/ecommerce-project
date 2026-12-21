
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import DashboardLayout from '../Components/DashboardLayout'
import '../Pages/CSS/Product.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000'

const Products = () => {

    const [showModal, setShowModal] = useState(false)
    const [categories, setCategories] = useState([])
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(false)
    const [images, setImages] = useState([])
    const [formData, setFormData] = useState({
        productName: '',
        productDesc: '',
        productPrice: '',
        productCategory: '',
    })

    const [previewImages, setPreviewImages] = useState([])
    // Fetch Categories
    const fetchCategories = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/category/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            console.log(res);
            setCategories(res.data.category || res.data);

        } catch (error) {
            console.log(error)

        }
    }

    // Fetch Products
    const fetchProducts = async () => {
        try {
            const res = await axios.get(`${API_URL}/api/product/get-all`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })

            console.log("Products Data:", res.data);

            setProducts(res.data.products || res.data);

        } catch (error) {

            console.log(error);
        }
    }
    useEffect(() => {
        fetchCategories()
        fetchProducts()
    }, [])

    // Input Handle
    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({
            ...formData,
            [name]: value
        })
    }
    // Multiple Image Handle
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files)

        setImages(files)

        const previews = files.map((file) => ({
            name: file.name,
            url: URL.createObjectURL(file)
        }))

        setPreviewImages(previews)
    }
    // Create Product
    const handleSubmit = async (e) => {
        e.preventDefault()
        if (!formData.productName ||
            !formData.productPrice ||
            !formData.productCategory) {
            alert('Please fill all required fields')
            return
        }
        try {
            setLoading(true)
            const data = new FormData()
            data.append('productName', formData.productName)
            data.append('productDesc', formData.productDesc)
            data.append('productPrice', formData.productPrice)
            data.append('productCategory', formData.productCategory)
            images.forEach((img) => {
                data.append('productImage', img)
            })
            console.log(data);


            const res = await axios.post(`${API_URL}/api/product/add`, data, {
                headers: {
                    'Authorization': localStorage.getItem('token'),
                }
            })
            console.log(res.data)
            await fetchProducts()
            closeModal()
            alert('Product created successfully')
        } catch (error) {
            console.log('Add Product Error:', error.response?.data || error.message)
        } finally {
            setLoading(false)
        }
    }
    // Delete Product
    const handleDeleteProduct = async (id) => {
        if (!window.confirm('Delete this product?')) return
        try {
            await axios.delete(`${API_URL}/api/product/delete/${id}`, {
                headers: {
                    'Authorization': localStorage.getItem('token')
                }
            })
            await fetchProducts()
        } catch (error) {
            alert(error.response?.data?.message || 'Failed to delete product')
        }
    }

    // Close Modal
    const closeModal = () => {
        setShowModal(false)
        setFormData({
            productName: '',
            productDesc: '',
            productPrice: '',
            productCategory: '',
            productImage: []
        })
        setPreviewImages([])
    }

    return (
        <>
            <DashboardLayout>
                <div className="products-page">
                    {/* Header */}
                    <div className="products-header">
                        <div>
                            <h2>All Products</h2>
                            <p>Manage and organize your products</p>
                        </div>
                        <button
                            className="add-product-btn"
                            onClick={() => setShowModal(true)}
                        >
                            <span>+</span> Add Product
                        </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {products.length > 0 ? (
                            products.map((item, index) => (
                                <div
                                    key={item._id || index}
                                    style={{
                                        background: '#EAE5D8',
                                        border: '1px solid #D8D0BD',
                                        borderRadius: 12,
                                        padding: 12,
                                        display: 'flex',
                                        gap: 12,
                                        alignItems: 'center'
                                    }}
                                >
                                    <img
                                        src={item.productImage?.[0]?.image}
                                        alt={item.productName}
                                        style={{
                                            width: 64,
                                            height: 64,
                                            objectFit: 'cover',
                                            borderRadius: 10,
                                            border: '1px solid #D8D0BD',
                                            flexShrink: 0
                                        }}
                                    />
                                    <div style={{ flex: 1, minWidth: 0 }}>
                                        <div style={{ fontWeight: 700, fontSize: 14, color: '#303B2D', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {item.productName}
                                        </div>
                                        <div style={{ fontSize: 12, color: '#625F52', margin: '3px 0' }}>
                                            {item.productCategory?.categoryName || 'Uncategorized'} &bull; <strong>₹{item.productPrice}</strong>
                                        </div>
                                        <div style={{ fontSize: 11, color: '#625F52', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                            {item.productDesc}
                                        </div>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => handleDeleteProduct(item._id)}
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
                                No products added yet
                            </div>
                        )}
                    </div>
                    {showModal && (
                        <div
                            className="product-modal-overlay"
                            onClick={closeModal}>
                            <div
                                className="product-modal"
                                onClick={(e) => e.stopPropagation()}>

                                {/* Modal Header */}
                                <div className="product-modal-header">
                                    <div>
                                        <h2>Add New Product</h2>
                                        <p>Enter product details below</p>
                                    </div>
                                    <button
                                        className="modal-close"
                                        onClick={closeModal}>×</button>
                                </div>
                                {/* Modal Form */}
                                <form onSubmit={handleSubmit}>
                                    <div className="product-modal-body">
                                        {/* Product Name */}
                                        <div className="form-group">
                                            <label>Product Name *</label>
                                            <input
                                                type="text"
                                                name="productName"
                                                placeholder="Enter product name"
                                                value={formData.productName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {/* Product Description */}
                                        <div className="form-group">
                                            <label>Product Description</label>
                                            <textarea
                                                name="productDesc"
                                                placeholder="Enter product description"
                                                rows="3"
                                                value={formData.productDesc}
                                                onChange={handleChange}
                                            />
                                        </div>
                                        {/* Price and Category */}
                                        <div className="form-row">
                                            <div className="form-group">
                                                <label>Product Price *</label>
                                                <input
                                                    type="number"
                                                    name="productPrice"
                                                    placeholder="Enter price"
                                                    min="0"
                                                    value={formData.productPrice}
                                                    onChange={handleChange} />
                                            </div>
                                            <div className="form-group">
                                                <label>Category *</label>
                                                <select
                                                    name="productCategory"
                                                    value={formData.productCategory}
                                                    onChange={handleChange}>
                                                    <option value="">
                                                        Select Category
                                                    </option>
                                                    {categories.map((cat) => (
                                                        <option
                                                            key={cat._id}
                                                            value={cat._id}
                                                        >
                                                            {cat.categoryName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                        {/* Multiple Images */}
                                        <div className="form-group">
                                            <label>Product Images</label>
                                            <label className="image-upload-box">
                                                <span className="upload-icon">☁</span>
                                                <strong>Click to upload images</strong>
                                                <small>
                                                    You can select multiple images
                                                </small>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    multiple
                                                    onChange={handleImageChange}
                                                />

                                            </label>

                                        </div>

                                        {/* Image Preview */}
                                        {previewImages.length > 0 && (
                                            <div className="image-preview-container">

                                                {previewImages.map((image, index) => (

                                                    <div
                                                        className="preview-item"
                                                        key={index}
                                                    >
                                                        <img
                                                            src={image.url}
                                                            alt={image.name}
                                                        />
                                                    </div>

                                                ))}

                                            </div>

                                        )}

                                    </div>

                                    {/* Modal Footer */}
                                    <div className="product-modal-footer">

                                        <button
                                            type="button"
                                            className="cancel-btn"
                                            onClick={closeModal}
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            className="save-product-btn"
                                            disabled={loading}
                                        >
                                            {loading
                                                ? 'Saving...'
                                                : 'Save Product'
                                            }
                                        </button>

                                    </div>

                                </form>

                            </div>

                        </div>

                    )}

                </div>

            </DashboardLayout>


        </>
    )
}

export default Products
