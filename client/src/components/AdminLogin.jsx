import { useState } from "react";
import { 
    TextField, 
    Button, 
    Typography, 
    Box, 
    Alert,
    Fade
} from "@mui/material";
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
    const [admin, setAdmin] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onValueChange = (e) => {
        setAdmin({ ...admin, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleLogin = async () => {
        if (!admin.username || !admin.password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8081/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(admin)
            });
            
            if (response.ok) {
                const data = await response.json();
                if (data.role === 'admin') {
                    localStorage.setItem('username', data.username);
                    localStorage.setItem('role', data.role);
                    navigate('/admin-home');
                } else {
                    setError('You are not authorized as admin.');
                }
            } else {
                setError('Invalid username or password');
            }
        } catch (error) {
            setError('Connection error. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    };

    return (
        <Box
            sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                padding: 2
            }}
        >
            <Box
                sx={{
                    padding: 4,
                    borderRadius: 3,
                    backgroundColor: 'white',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    minWidth: 350,
                    maxWidth: 400,
                    textAlign: 'center'
                }}
            >
                <Typography variant="h4" sx={{ mb: 1, fontWeight: 600, color: '#667eea' }}>
                    🔐 Admin Portal
                </Typography>
                
                <Typography variant="h6" sx={{ mb: 1, color: '#2c3e50' }}>
                    Administrator Access
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 3, color: '#7f8c8d' }}>
                    Sign in to manage the invoice system
                </Typography>

                {error && (
                    <Fade in={!!error}>
                        <Alert severity="error" sx={{ mb: 2 }}>
                            {error}
                        </Alert>
                    </Fade>
                )}

                <TextField
                    name="username"
                    label="Admin Username"
                    variant="outlined"
                    fullWidth
                    onChange={onValueChange}
                    onKeyPress={handleKeyPress}
                    autoComplete="off"
                    sx={{ mb: 2 }}
                />

                <TextField
                    name="password"
                    label="Admin Password"
                    type="password"
                    variant="outlined"
                    fullWidth
                    onChange={onValueChange}
                    onKeyPress={handleKeyPress}
                    autoComplete="off"
                    sx={{ mb: 3 }}
                />

                <Button 
                    variant="contained" 
                    fullWidth
                    onClick={handleLogin}
                    disabled={loading}
                    sx={{ 
                        mb: 2,
                        py: 1.5,
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        '&:hover': {
                            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                        }
                    }}
                >
                    {loading ? 'Signing In...' : 'Admin Sign In'}
                </Button>

                {/* No forgot password for admin */}
            </Box>
        </Box>
    );
};

export default AdminLogin; 