import { useState } from "react";
import { TextField, Button, Typography, Box, styled, MenuItem } from "@mui/material";

const Background = styled(Box)({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
});

const Card = styled(Box)({
    padding: '40px 30px',
    borderRadius: 16,
    boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
    background: '#fff',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minWidth: 350,
});

const Register = ({ onSwitchToLogin }) => {
    const [form, setForm] = useState({ username: '', password: '', role: 'user' });
    const [loading, setLoading] = useState(false);

    const onValueChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleRegister = async () => {
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8081/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (response.ok) {
                alert('Registration successful! Please login.');
                onSwitchToLogin();
            } else {
                alert('Registration failed. Try a different username.');
            }
        } catch (error) {
            alert('Error connecting to server');
        }
        setLoading(false);
    };

    return (
        <Background>
            <Card>
                <Typography variant="h5" sx={{ mb: 2 }}>Register</Typography>
                <TextField
                    name="username"
                    label="Username"
                    variant="standard"
                    onChange={onValueChange}
                    autoComplete="off"
                    sx={{ mb: 2 }}
                />
                <TextField
                    name="password"
                    label="Password"
                    type="password"
                    variant="standard"
                    onChange={onValueChange}
                    autoComplete="off"
                    sx={{ mb: 2 }}
                />
                <TextField
                    select
                    name="role"
                    label="Role"
                    value={form.role}
                    onChange={onValueChange}
                    sx={{ mb: 3, minWidth: 120 }}
                >
                    <MenuItem value="user">User</MenuItem>
                    <MenuItem value="admin">Admin</MenuItem>
                </TextField>
                <Button variant="contained" onClick={handleRegister} sx={{ minWidth: 120 }} disabled={loading}>
                    {loading ? 'Registering...' : 'Register'}
                </Button>
                <Typography variant="body2" sx={{ mt: 2, color: '#1976d2', cursor: 'pointer' }} onClick={onSwitchToLogin}>
                    Already have an account? Login
                </Typography>
            </Card>
        </Background>
    );
};

export default Register;
