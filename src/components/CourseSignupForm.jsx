import axios from "axios";
import { useEffect, useState } from "react";

export default function CourseSignupForm() {
    const [courses, setCourses] = useState([]);
    const [form, setForm] = useState({name:'', email: '', course_id: ''});
    const [msg, setMsg] = useState('');

    useEffect(() => {axios.get('http://localhost:8000/api/courses')
        .then(res => setCourses(res.data))
    }, []);

    const handleChange = e => {setForm({...form, [e.target.name]:
        e.target.value
    })};

    const handleSubmit = e=> {e.preventDefault();
        axios.post('http://localhost:8000/api/register-course', form)
        .then(()=>{setMsg('Registration successful !');
            setForm({name:'', email:'', course_id:''})
        }).catch(err =>{setMsg('Failed: '+ (err.response?.data?.message || 'Error'));});
    }

    return (
        <div className="container">
            <div className="p-4 bg-light rounded">
                <h4> Enroll in a Course </h4>

                <form action="" onSubmit={handleSubmit}>
                    <input type="text" onChange={handleChange} name="name" value={form.name} className="form-control mb-2" placeholder="Full Name" required />
                    <input type="email" onChange={handleChange} name="email" value={form.email} className="form-control mb-2" placeholder="Email" required />
                    <select name="course_id" value={form.course_id} onChange={handleChange} className="form-control mb-2" required id="">
                        <option value="">Select Course</option>
                        {courses.map(c=> <option key={c.id} value={c.id}>{c.title}</option> )}
                    </select>
                    <button className="btn btn-success">Register</button>
                </form>
                {msg && <p className="mt-2 text-success">{msg}</p>}
            </div>
        </div>
    )
    
};
