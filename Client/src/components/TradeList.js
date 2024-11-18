// src/TradeList.js

import React, { useEffect, useState } from 'react';
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import { getOpenTrades, acceptTrade } from '../services/TradeAPI';

function TradeList() {
    const [trades, setTrades] = useState([]);

    useEffect(() => {
        // Fetch open trades on component mount
        async function fetchTrades() {
            const openTrades = await getOpenTrades();
            setTrades(openTrades);
        }
        fetchTrades();
    }, [getOpenTrades]);

    return (
        <Box sx={{ maxWidth: 600, margin: '0 auto', padding: 2 }}>
            <Typography variant="h5" gutterBottom>
                Open Trades
            </Typography>
            {trades.length === 0 ? (
                <Typography>No open trades available.</Typography>
            ) : (
                trades.map((trade) => (
                    <Card key={trade.id} sx={{ marginBottom: 2 }}>
                        <CardContent>
                            <Typography variant="body1">
                                <strong>Energy Amount:</strong> {trade.energyAmount} kWh
                            </Typography>
                            <Typography variant="body1">
                                <strong>Price:</strong> ${trade.price}
                            </Typography>
                            <Button
                                variant="contained"
                                color="secondary"
                                sx={{ marginTop: 1 }}
                                onClick={() => acceptTrade(trade.id)}
                            >
                                Accept Trade
                            </Button>
                        </CardContent>
                    </Card>
                ))
            )}
        </Box>
    );
}

export default TradeList;
