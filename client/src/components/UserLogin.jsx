import { useState } from "react";
import { 
    TextField, 
    Button, 
    Typography, 
    Box, 
    Alert,
    Fade,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getUserInvoices } from "../services/api";
import { useEffect } from "react";

const UserLogin = ({ onSwitchToRegister }) => {
    const [user, setUser] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [forgotOpen, setForgotOpen] = useState(false);
    const [forgotUser, setForgotUser] = useState('');
    const [resetMsg, setResetMsg] = useState('');
    const navigate = useNavigate();

    const onValueChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const handleLogin = async () => {
        if (!user.username || !user.password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch('http://localhost:8081/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(user)
            });
            
            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('username', data.username);
                localStorage.setItem('role', data.role);
                
                if (data.role === 'admin') {
                    navigate('/admin-home');
                } else {
                    navigate('/home');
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

    useEffect(() => {
        const getData = async () => {
            const username = localStorage.getItem('username');
            if (username) {
                await getUserInvoices(username);
            }
        };
        getData();
    }, []);

    // Forgot password handlers
    const handleForgotOpen = () => {
        setForgotOpen(true);
        setForgotUser('');
        setResetMsg('');
    };
    const handleForgotClose = () => {
        setForgotOpen(false);
        setForgotUser('');
        setResetMsg('');
    };
    const handleForgotSubmit = () => {
        if (!forgotUser) {
            setResetMsg('Please enter your username or email.');
            return;
        }
        // Simulate sending reset link
        setResetMsg('If this account exists, a password reset link has been sent to your email.');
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
                    📄 Invoice Manager
                </Typography>
                
                <Typography variant="h6" sx={{ mb: 1, color: '#2c3e50' }}>
                    Welcome Back
                </Typography>
                
                <Typography variant="body2" sx={{ mb: 3, color: '#7f8c8d' }}>
                    Sign in to manage your invoices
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
                    label="Username"
                    variant="outlined"
                    fullWidth
                    onChange={onValueChange}
                    onKeyPress={handleKeyPress}
                    autoComplete="off"
                    sx={{ mb: 2 }}
                />

                <TextField
                    name="password"
                    label="Password"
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
                    {loading ? 'Signing In...' : 'Sign In'}
                </Button>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography 
                        variant="body2" 
                        sx={{ 
                            color: '#667eea', 
                            cursor: 'pointer',
                            '&:hover': { textDecoration: 'underline' }
                        }} 
                        onClick={handleForgotOpen}
                    >
                        Forgot Password?
                    </Typography>
                    
                    {typeof onSwitchToRegister === 'function' && (
                        <Typography 
                            variant="body2" 
                            sx={{ 
                                color: '#667eea', 
                                cursor: 'pointer',
                                '&:hover': { textDecoration: 'underline' }
                            }} 
                            onClick={onSwitchToRegister}
                        >
                            New user? Create an account
                        </Typography>
                    )}
                </Box>

                {/* Forgot Password Dialog */}
                <Dialog open={forgotOpen} onClose={handleForgotClose}>
                    <DialogTitle>Forgot Password</DialogTitle>
                    <DialogContent>
                        <TextField
                            autoFocus
                            margin="dense"
                            label="Username or Email"
                            type="text"
                            fullWidth
                            variant="standard"
                            value={forgotUser}
                            onChange={e => setForgotUser(e.target.value)}
                        />
                        {resetMsg && <Alert severity="info" sx={{ mt: 2 }}>{resetMsg}</Alert>}
                    </DialogContent>
                    <DialogActions>
                        <Button onClick={handleForgotClose}>Cancel</Button>
                        <Button onClick={handleForgotSubmit}>Send Reset Link</Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </Box>
    );
};

export default UserLogin; 