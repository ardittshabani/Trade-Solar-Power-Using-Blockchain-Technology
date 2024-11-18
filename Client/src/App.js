import './App.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Login from './pages/login';
import Register from './pages/register';
import WalletConnect from './components/WalletConnect';
import CreateTradeForm from './components/CreateTradeForm';
import TradeList from './components/TradeList';

function App() {
  return (
    <Router>
      <div style={{ textAlign: 'center' }}>
        <nav>
          <Link to="/login" style={{ margin: '10px' }}>Login</Link>
          <Link to="/register" style={{ margin: '10px' }}>Register</Link>
          <Link to="/wallet" style={{ margin: '10px' }}>Wallet Connect</Link>
          <Link to="/create-trade-form" style={{ margin: '10px' }}>Create Trade</Link>
          <Link to="/trade-list" style={{ margin: '10px' }}>TradeList</Link>
        </nav>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/create-trade-form" element={<CreateTradeForm />} />
          <Route path="/wallet" element={<WalletConnect />} />
          <Route path="/trade-list" element={<TradeList />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
