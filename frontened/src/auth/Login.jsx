import { USER_API } from '@/Api';
import axiosInstance from '@/lib/axios';
import { setuser } from '@/redux/user.slice';
import axios from 'axios';
import { Loader2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

const Login = () => {
const navigate=useNavigate()
    const [input, setinput] = useState({
        // name:"",
        email:"",
        password:"",
        role:""
    })
    
    
    const [loading, setloading] = useState(false)

        const handleform=async(e)=>{
            e.preventDefault()
            try{

                setloading(true)
                const response = await axiosInstance.post('/user/login',input,{
               
            })
               
            navigate("/home")
              
        }catch(error){
            console.log(error)
        }finally{
            
            setloading(false)
        }
    
        }
        
        useEffect(() => {
          
        }, [])
        
    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Login</h2>
            <form style={styles.form}>
                <input
                    type="email"
                    placeholder="Enter Email"
                    style={styles.input}
                    value={input.email}
                    onChange={(e) => setinput({ ...input, email: e.target.value })}
                />
                <input
                    type="password"
                    placeholder="Enter Password"
                    style={styles.input}
                    value={input.password}
                    onChange={(e) => setinput({ ...input, password: e.target.value })}
                />
                <select style={styles.input}
                    value={input.role}
                    onChange={(e) => setinput({ ...input, role: e.target.value })}>
                    <option value="">Select Role</option>
                    <option value="student">Student</option>
                    <option value="teacher">Teacher</option>
                    <option value="admin">Admin</option>
                </select>
                {
                    loading ? <Loader2 className='animate-spin' /> :
                        <button type="submit" disabled={loading} style={styles.button} onClick={handleform}>
                            Login
                        </button>
                }
            </form>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '400px',
        margin: '100px auto',
        padding: '2rem',
        border: '1px solid #ddd',
        borderRadius: '12px',
        boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        textAlign: 'center',
        background: '#fff',
    },
    title: {
        marginBottom: '1.5rem',
        color: '#333',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    input: {
        padding: '10px',
        fontSize: '16px',
        borderRadius: '8px',
        border: '1px solid #ccc',
    },
    button: {
        padding: '10px',
        fontSize: '16px',
        borderRadius: '8px',
        border: 'none',
        backgroundColor: '#007bff',
        color: 'white',
        cursor: 'pointer',
    }
};

export default Login;
