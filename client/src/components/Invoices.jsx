// import {Table,TableHead,TableBody,TableRow,TableCell,Button,styled} from "@mui/material";

// const styledTable = styled(Table)({
//     width:'80%',
//     margin:20,
//     marginTop:40

// })

// const Invoices=({invoices})=>{
//     return(
//         <styledTable>
//             <TableHead>
//                 <TableRow>
//                     <TableCell>Vendor</TableCell>
//                     <TableCell>Product</TableCell>
//                     <TableCell>Amount</TableCell>
//                     <TableCell>Date</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell>Action</TableCell>
//                 </TableRow>
//             </TableHead>
//             <TableBody>
//                 {
//                     invoices.map(invoice =>(
//                         <TableRow>
//                         <TableCell>{invoice.vendor}</TableCell>
//                         <TableCell>{invoice.product}</TableCell>
//                         <TableCell>{invoice.amount}</TableCell>
//                         <TableCell>{invoice.date}</TableCell>
//                         <TableCell>{invoice.action}</TableCell>
//                     <TableCell>
//                         <Button variant="contained" color="success">Mark Done</Button>
//                     </TableCell>
//                         </TableRow>
//                     ))
//                 }
//             </TableBody>
//         </styledTable>
//     )
// }

// export default Invoices;
// import { TableCell, Table, TableHead, TableRow, TableBody, Button, Typography, styled } from '@mui/material';

// const StyledTable = styled(Table)({
//     margin: 20,
//     marginTop: 40,
//     width: '80%',
//     '& > thead > tr > th': {
//         background: '#000',
//         color: '#FFFFFF',
//         fontSize: 18
//     },
//     '& > tbody > tr > td': {
//         fontSize: 16
//     },
//     '& > tbody > p': {
//         fontSize: 18,
//         marginTop: 15
//     }
// })

// const Invoices = ({ invoices, removeInvoice }) => {
//     return (
//         <StyledTable>
//             <TableHead>
//                 <TableRow>
//                     <TableCell>Vendor</TableCell>
//                     <TableCell>Product</TableCell>
//                     <TableCell>Amount</TableCell>
//                     <TableCell>Date</TableCell>
//                     <TableCell>Status</TableCell>
//                     <TableCell>Action</TableCell>
//                 </TableRow>
//             </TableHead>
//             <TableBody>
//                 {
//                     invoices && Array.isArray(invoices) && invoices.length > 0 ?
//                         invoices.map(invoice => (
//                             <TableRow key={invoice.id}>
//                                 <TableCell>{invoice.vendor}</TableCell>
//                                 <TableCell>{invoice.product}</TableCell>
//                                 <TableCell>Rs {invoice.amount}</TableCell>
//                                 <TableCell>{invoice.date}</TableCell>
//                                 <TableCell>{invoice.action}</TableCell>
//                                 <TableCell><Button variant="contained" color="success" onClick={() => removeInvoice(invoice.id)}>Mark Done</Button></TableCell>
//                             </TableRow>
//                         ))
//                         :
//                         <Typography>No pending invoices</Typography>
//                 }
//             </TableBody>
//         </StyledTable>
//     )
// }

// export default Invoices;
import { TableCell, Table, TableHead, TableRow, TableBody, Button, Typography, styled } from '@mui/material';

const StyledTable = styled(Table)({
    margin: 20,
    marginTop: 40,
    width: '80%',
    '& > thead > tr > th': {
        background: '#000',
        color: '#FFFFFF',
        fontSize: 18
    },
    '& > tbody > tr > td': {
        fontSize: 16
    }
});

const Invoices = ({ invoices, removeInvoice, isAdmin = false }) => {
    return (
        <StyledTable>
            <TableHead>
                <TableRow>
                    <TableCell>Vendor</TableCell>
                    <TableCell>Product</TableCell>
                    <TableCell>Amount</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                    {isAdmin && <TableCell>Action</TableCell>}
                </TableRow>
            </TableHead>
            <TableBody>
                {
                    invoices && invoices.length > 0 ? (
                        invoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell>{invoice.vendor}</TableCell>
                                <TableCell>{invoice.product}</TableCell>
                                <TableCell>Rs {invoice.amount}</TableCell>
                                <TableCell>{invoice.date}</TableCell>
                                <TableCell>{invoice.action}</TableCell>
                                {isAdmin && (
                                    <TableCell>
                                        <Button
                                            variant="contained"
                                            color="success"
                                            onClick={() => removeInvoice(invoice.id)}
                                        >
                                            Mark Done
                                        </Button>
                                    </TableCell>
                                )}
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={isAdmin ? 6 : 5} align="center">
                                <Typography variant="body1" color="textSecondary">
                                    No pending invoices
                                </Typography>
                            </TableCell>
                        </TableRow>
                    )
                }
            </TableBody>
        </StyledTable>
    );
};

export default Invoices;
