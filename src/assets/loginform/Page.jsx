import React, { useState } from 'react'
import './Page.css'

const Form = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        mobile: '',
        photo: null
    });

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'file' ? files[0] : value
        }));
    };

    const isFormValid = () => {
        return (
            formData.name.trim() &&
            formData.email.trim() &&
            formData.password.trim() &&
            formData.confirmPassword.trim() &&
            formData.mobile.trim() &&
            formData.photo
        );
    };

    return (
        <div className='center'>
            <div className="first">
                <h2 className='form-title'>Registration Form</h2>
                <div className="login">
                    <label><b>Name</b></label>
                    <input
                        type="text"
                        name="name"
                        placeholder='Enter your name'
                        value={formData.name}
                        onChange={handleChange}
                    />
                </div>
                <div className="login">
                    <label><b>E-mail:</b></label>
                    <input
                        type="email"
                        name="email"
                        placeholder='Enter your e-mail'
                        value={formData.email}
                        onChange={handleChange}
                    />
                </div>
                <div className="login">
                    <label><b>Password:</b></label>
                    <input
                        type="password"
                        name="password"
                        placeholder='Enter your password'
                        value={formData.password}
                        onChange={handleChange}
                    />
                </div>
                <div className="login">
                    <label><b>Confirm Password:</b></label>
                    <input
                        type="password"
                        name="confirmPassword"
                        placeholder='Confirm Password'
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                </div>
                <div className="login">
                    <label><b>Mobile number</b></label>
                    <input
                        type="tel"
                        name="mobile"
                        placeholder='Enter your number'
                        value={formData.mobile}
                        onChange={handleChange}
                    />
                </div>
                <div className="login">
                    <label>Upload photo:</label>
                    <input
                        type="file"
                        name="photo"
                        accept='image/*'
                        onChange={handleChange}
                    />
                </div>
                <div className="btn">
                    <button disabled={!isFormValid()}>Submit</button>
                </div>
            </div>
        </div>
    )
}

export default Form
