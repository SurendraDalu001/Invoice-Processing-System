import React, { useState, useEffect } from "react";
import Header from '../components/Header';
import { Box, Typography, Button } from '@mui/material';
import AddInvoice from "../components/AddInvoice";
import Invoices from "../components/Invoices";
import { getAllInvoices, deleteInvoice } from "../services/api";

const AdminHome = () => {
    const [addInvoice, setAddInvoice] = useState(false);
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        const getData = async () => {
            const response = await getAllInvoices();
            if (response && response.data) {
                setInvoices(response.data);
            } else {
                setInvoices([]);
                console.log('No data received from getAllInvoices:', response);
            }
        };
        getData();
    }, [addInvoice]);

    const toggleInvoice = () => {
        setAddInvoice(true);
    };
    const removeInvoice = async (id) => {
        await deleteInvoice(id);
        const updatedInvoice = invoices.filter(invoice => invoice.id !== id);
        setInvoices(updatedInvoice);
    };
    return (
        <>
            <Header />
            <Box style={{ margin: 20 }}>
                <Typography variant="h4">Admin - All Invoices</Typography>
                {!addInvoice && <Button
                    variant="contained"
                    style={{ marginTop: 15 }}
                    onClick={() => toggleInvoice()}
                >Add Invoice</Button>
                }
                {addInvoice && <AddInvoice setAddInvoice={setAddInvoice} />}
                <Box>
                    <Invoices
                        invoices={invoices}
                        removeInvoice={removeInvoice}
                    />
                </Box>
            </Box>
        </>
    );
};

export default AdminHome; 