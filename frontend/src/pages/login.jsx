import React, {useState} from 'react';

import Button from '../components/button'
import Alert from '../components/alert';

export default function login(){
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const[success, setSuccess]= useState('');
    const[loading, setLoading]= useState(false);

    const handleChange= (e)=>{
        const {name, value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }));
    };

    const handleFormSubmit = async(e)=>{
        e.preventDefault();
        setError('');
        setSuccess('');

        const {email, password}= formData;

        if (!email || !password) {
            setError('Please provide both your email adress and password')
            return;
        }

        setLoading(true);
        try{
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({email, password})
            });

            if(!response.ok){
                const errorText=await response.text();
                throw new Error('Authentication failed. Invalid credentials');
            }
            const text = await response.text();
            const data = text? JSON.parse(text):{};

            localStorage.setItem('token', data.token);

            setSuccess('Authentication successful! Redirecting to home page');

            setTimeout(()=> {
                window.location.href = 'http://localhost:3000/home';
            }, 1500);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return(
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Account Login</h2>

                {error && <Alert type='error' message={error}></Alert>}
                {success && <Alert type='success' message={success}></Alert>}

                <form onSubmit={handleFormSubmit} style={styles.format}>
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Email Address</label>
                            <input
                                type= 'email'
                                name= 'email'
                                value={formData.email}
                                onChange={handleChange}
                                style={styles.input}></input>
                        </div>
                
                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Password</label>
                            <input
                            type= 'password'
                            name= 'password'
                            value={formData.password}
                            onChange={handleChange}
                            style={styles.input}></input>
                        </div>
    
                        <Button type='submit' disabled={loading} style={styles.authBtn}>
                            Login
                        </Button>
                    </form>
                    <div style={styles.footer}>
                        <p style={styles.footerText}>
                            Don't have an account? <a href='./signup' style={styles.link}>Sign up here</a>
                        </p>
                    </div>
            </div>
        </div>
    )
};

const styles = {
    container:{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHieght: '100vh',
        backgroundColor: '#332a40',
        fontFamily: 'sans-serif',
        padding: '20px'
    },
    card:{
        backgroundColor: '#51366d',
        padding: '40px',
        borderRadius: '8px',
        width: '100%',
        maxWidth: '450px',
        boxShadow: 'O 4px 15px rgba(112, 43, 109, 0.3)'
    },
    title:{
        color: '#5c298b',
        margin: '0 0 24px 0',
        textAlign: 'center',
        fontweight: '600px'
    },
    form:{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
    },
    inputGroup:{
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
    },
    label:{
        color: '#89189f',
        fontSize: '14px',
        fontWeight: '500'
    },
    input:{
        padding: '12px',
        borderRadius: '4px',
        border: '1px solid #7d3f87',
        backgroundColor: '#4b2052',
        color: '#64236e',
        fontSize: '16px',
        outline: 'none'
    },
    authBtn:{
        backgroundColor: '#7c3aed',
        border: 'none',
        borderRadius: '4px',
        fontColor: '#4c2121',
        padding: '6px 12px',
        cursor: 'pointer',
        fontWeight: '20px',
    }
};
