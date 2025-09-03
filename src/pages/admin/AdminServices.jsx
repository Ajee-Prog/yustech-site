import axios from "axios";
import { useEffect, useState } from "react";

export default function AdminServices() {
    const [services, setServices] = useState([]);
    const [form, setForm] = useState({title: '', description: ''});

    useEffect(() => {
        fetchServices()
    }, []);

    const fetchServices = async () => {
        const res = await axios.get('http://localhost:8000/api/services');
        setServices(res.data);
    };

    const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await axios.post('http://localhost:8000/api/services', form);
        setForm({title: '', description: ''});
        fetchServices();
    };

    return (
        <div className="container py-4">
            <h2> Manage Services</h2>
            <form onSubmit={handleSubmit} action="" className="mb-4">
                <input type="text" name="title" value={form.title} onChange={handleChange} placeholder="Title" className="form-control mb-2" />
                <textarea name="description" id="description" placeholder="Description" onChange={handleChange} value={form.description} className="form-control mb-2"></textarea>

                <button className="btn btn-success" type="submit">Add Service</button>
            </form>

            <ul className="list-group">
                {services.map( (s) => (
                    <li key={s.id} className="list-group-item">
                        <strong>{s.title}</strong>
                        <span> {s.description} </span>
                    </li>
                ))}
            </ul>
        </div>

    );
    
};

