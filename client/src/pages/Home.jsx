
// import React, { useState, useEffect } from "react";
// import Header from '../components/Header';
// import { Box, Typography, Button } from '@mui/material';
// import AddInvoice from "../components/AddInvoice";
// import Invoices from "../components/Invoices";
// import { getAllInvoices, deleteInvoice } from "../services/api";

// const Home = () => {
//     const [addInvoice, setAddInvoice] = useState(false);
//     const [invoices, setInvoices] = useState([]);

//     useEffect(() => {
//         const getData = async () => {
//             const response = await getAllInvoices();
//             console.log("Invoices from backend:", response.data);
//             setInvoices(response.data.filter(inv => inv.action === 'pending'));
//         };
//         getData();
//     }, [addInvoice]);

//     const toggleInvoice = () => {
//         setAddInvoice(true);
//     };
//     const removeInvoice = async (id) => {
//         // await deleteInvoice(id); // This line was removed as per the edit hint
//         const updatedInvoice = invoices.filter(invoice => invoice.id !== id);
//         setInvoices(updatedInvoice);
//     };
//     return (
//         <>
//             <Header />
//             <Box style={{ margin: 20 }}>
//                 <Typography variant="h4">Pending Invoices</Typography>
//                 {!addInvoice && <Button
//                     variant="contained"
//                     style={{ marginTop: 15 }}
//                     onClick={() => toggleInvoice()}
//                 >Add Invoice</Button>
//                 }
//                 {addInvoice && <AddInvoice setAddInvoice={setAddInvoice} />}
//                 <Box>
//                     <Invoices
//                         invoices={invoices}
//                         removeInvoice={removeInvoice}
//                     />
//                 </Box>
//             </Box>
//         </>
//     );
// };

// export default Home;
import React, { useState, useEffect } from "react";
import Header from '../components/Header';
import { Box, Typography, Button, Alert, CircularProgress } from '@mui/material';
import AddInvoice from "../components/AddInvoice";
import Invoices from "../components/Invoices";
import { getAllInvoices, deleteInvoice, getUserInvoices } from "../services/api";

const Home = () => {
    console.log("Home component is rendering..."); // Add this line to test
    
    const [addInvoice, setAddInvoice] = useState(false);
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        console.log("useEffect is running..."); // Add this line to test
        const fetchInvoices = async () => {
            try {
                setLoading(true);
                setError('');
                
                const username = localStorage.getItem("username");
                const userRole = localStorage.getItem("role");
                console.log("Username from localStorage:", username);
                console.log("User role:", userRole);
                
                if (!username) {
                    setError('No user logged in. Please login first.');
                    setLoading(false);
                    return;
                }

                // First, let's check if we can get all invoices to see if the backend is working
                console.log("Testing backend connection...");
                const allInvoicesResponse = await getAllInvoices();
                console.log("All invoices from backend:", allInvoicesResponse.data);
                
                // Now get user-specific invoices
                console.log("Fetching invoices for user:", username);
                const response = await getUserInvoices(username);
                console.log("Fetched invoices for user:", response.data);
                
                if (response.data && Array.isArray(response.data)) {
                    const pending = response.data.filter(inv => inv.action === "pending");
                    console.log("Pending invoices for user:", pending);
                    setInvoices(pending);
                } else {
                    console.log("No invoices data or invalid format:", response.data);
                    setInvoices([]);
                }
            } catch (err) {
                console.error("Error fetching invoices:", err);
                setError('Failed to load invoices. Please try again.');
                setInvoices([]);
            } finally {
                setLoading(false);
            }
        };
        
        fetchInvoices();
    }, [addInvoice]);

    const toggleInvoice = () => {
        setAddInvoice(true);
    };

    const removeInvoice = async (id) => {
        // Only admin can delete invoices
        const userRole = localStorage.getItem("role");
        if (userRole !== 'admin') {
            alert('Only admin can delete invoices');
            return;
        }
        
        const updatedInvoice = invoices.filter(invoice => invoice.id !== id);
        setInvoices(updatedInvoice);
    };

    if (loading) {
        return (
            <>
                <Header />
                <Box style={{ margin: 20, display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '200px' }}>
                    <CircularProgress />
                </Box>
            </>
        );
    }

    const userRole = localStorage.getItem("role");
    const isAdmin = userRole === 'admin';

    return (
        <>
            <Header />
            <Box style={{ margin: 20 }}>
                <Typography variant="h4">Pending Invoices</Typography>
                
                {error && (
                    <Alert severity="error" sx={{ mt: 2, mb: 2 }}>
                        {error}
                    </Alert>
                )}

                {/* Only show Add Invoice button for admin */}
                {isAdmin && !addInvoice && (
                    <Button
                        variant="contained"
                        style={{ marginTop: 15 }}
                        onClick={toggleInvoice}
                    >
                        Add Invoice
                    </Button>
                )}
                
                {addInvoice && <AddInvoice setAddInvoice={setAddInvoice} />}
                
                <Box sx={{ mt: 3 }}>
                    {invoices.length === 0 && !error ? (
                        <Alert severity="info">
                            {isAdmin 
                                ? "No pending invoices found. Create a new invoice to get started!"
                                : "No pending invoices found for your account."
                            }
                        </Alert>
                    ) : (
                        <Invoices
                            invoices={invoices}
                            removeInvoice={removeInvoice}
                            isAdmin={isAdmin} // Pass admin status to Invoices component
                        />
                    )}
                </Box>
            </Box>
        </>
    );
};

export default Home;
