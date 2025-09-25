
import { useState } from "react";
import { TextField, Typography, Box, Button, styled, Alert } from "@mui/material";
import { saveInvoice } from "../services/api";

const Component = styled(Box)({
    marginTop: 20,
    '& > p': {
        fontSize: 26,
        marginBottom: 10
    },
    '& > div > div': {
        marginRight: 20,
        minWidth: 200
    }
});

const AddInvoice = ({ setAddInvoice }) => {
    const [invoice, setInvoice] = useState({
        vendor: '',
        product: '',
        amount: 0,
        date: '',
        action: 'pending',
        username: '' // Admin will specify which user this invoice is for
    });
    const [error, setError] = useState('');

    const onValueChange = (e) => {
        setInvoice({ ...invoice, [e.target.name]: e.target.value });
        if (error) setError('');
    };

    const addNewInvoice = async () => {
        // Check if user is admin
        const userRole = localStorage.getItem('role');
        if (userRole !== 'admin') {
            setError('Only administrators can create invoices');
            return;
        }

        // Validate required fields
        if (!invoice.vendor || !invoice.product || !invoice.amount || !invoice.date || !invoice.username) {
            setError('Please fill in all fields including username');
            return;
        }

        const invoiceData = { 
            ...invoice, 
            amount: Number(invoice['amount'])
        };
        
        console.log('Admin saving invoice with data:', invoiceData);
        await saveInvoice(invoiceData);
        setAddInvoice(false);
    };

    return (
        <Component>
            <Typography>Add Invoice (Admin Only)</Typography>
            
            {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {error}
                </Alert>
            )}

            <Box>
                <TextField 
                    name="vendor"
                    variant="standard"
                    placeholder="Enter vendor name"
                    onChange={onValueChange}
                    autoComplete="off"
                />
                <TextField 
                    name="product"
                    variant="standard"
                    placeholder="Enter product name"
                    onChange={onValueChange}
                    autoComplete="off"
                />
                <TextField 
                    name="amount"
                    variant="standard"
                    placeholder="Enter amount (in Rs)"
                    onChange={onValueChange}
                    type="number"
                    autoComplete="off"
                />
                <TextField 
                    name="date"
                    variant="standard"
                    placeholder="Enter date"
                    onChange={onValueChange}
                    type="date"
                    autoComplete="off"
                />
                <TextField 
                    name="username"
                    variant="standard"
                    placeholder="Enter customer username"
                    onChange={onValueChange}
                    autoComplete="off"
                />
                <Button
                    variant="contained"
                    onClick={addNewInvoice}
                >Add Invoice</Button>
            </Box>
        </Component>
    );
};

export default AddInvoice;