
import React, { useState } from 'react';
import { TextField, Button, Card, CardContent, Typography, Box } from '@mui/material';
import { createTrade } from '../services/TradeAPI';

function CreateTradeForm() {
    const [energyAmount, setEnergyAmount] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();

        // Call createTrade with the form data
        createTrade({ energyAmount, price });

        // Clear the form fields after submission
        setEnergyAmount('');
        setPrice('');
    };

    return (
        <Box sx={{ maxWidth: 400, margin: '0 auto', padding: 2 }}>
            <Card>
                <CardContent>
                    <Typography variant="h6" gutterBottom>
                        Create New Trade
                    </Typography>
                    <form onSubmit={handleSubmit}>
                        <TextField
                            label="Energy Amount (kWh)"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={energyAmount}
                            onChange={(e) => setEnergyAmount(e.target.value)}
                            required
                        />
                        <TextField
                            label="Price ($)"
                            variant="outlined"
                            fullWidth
                            margin="normal"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                        <Button
                            variant="contained"
                            color="primary"
                            type="submit"
                            fullWidth
                            sx={{ marginTop: 2 }}
                        >
                            Submit Trade
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
}

export default CreateTradeForm;
