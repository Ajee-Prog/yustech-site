import axios from "axios";
import { useState } from "react"

export default function StudentLogin() {

    const [form, setForm] = useState({email:'', password: ''});
    const [error, setError] = useState('');

    const login = (e)=> {
        e.preventDefault();

        axios.post('http://localhost:8000/api/student/login', form)
        .then(res=>{localStorage.setItem('student_email', form.email);
            window.location.href = 'studednt-dashboard';
        }).catch(()=>setError('Invalid email or password'));
    };



    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-8 col-md-8">
                    <form action="" onSubmit={login}>
                        <input type="email" name="email" id="" placeholder="Email" onChange={e=> setForm({...form, email: e.target.value})} required />
                        <input type="password" name="password" id="" placeholder="Password" onChange={e=> setForm({...form, password: e.target.value})} required/>
                        <button type="submit">Login</button>
                        {error && <p>{error}</p>}
                    </form>
                </div>
            </div>
        </div>
    )
};
