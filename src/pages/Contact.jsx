import axios from "axios";
import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({name: '', email: '', message: ''});
    const handleChange = (e)=> setFormData({...formData, [e.target.name]: e.target.value});

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post('http://localhost:8000/api/contact', formData);
            alert('Message sent!');
            
        } catch (error) {
            alert('Failed to send message.');
            
        }
        
    };

    return (
        <div className="container py-5">
            <h1> Contact Us</h1>
            <form onSubmit={handleSubmit} action="" className="mt-3">
                <input type="text" className="form-control mb-2" name="name" placeholder="Your Name" onChange={handleChange} />
                <input type="text" className="form-control mb-2" name="email" placeholder="Your Email" onChange={handleChange} />
                <textarea name="message" id="" className="form-control mb-2" placeholder="Message" onChange={handleChange}></textarea>
                <button className="btn btn-primary" type="submit"> Send </button>
            </form>
        </div>
    );
    
};
