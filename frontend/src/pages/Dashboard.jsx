import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import api from '../api';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const statsRes = await api.get('/api/stats');
      setStats(statsRes.data);

      const txRes = await api.get('/api/transactions?limit=20');
      setTransactions(txRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!stats) return <div>Loading dashboard...</div>;

  const chartData = [
    { name: 'Legitimate', value: stats.legitimate_transactions, fill: '#22c55e' },
    { name: 'Fraudulent', value: stats.fraudulent_transactions, fill: '#ef4444' }
  ];

  return (
    <div>
      <h1 style={{ marginBottom: '2rem' }}>Admin Dashboard</h1>
      
      <div className="grid-3" style={{ marginBottom: '2rem' }}>
        <div className="glass-card stat-card">
          <div style={{ color: 'var(--text-secondary)' }}>Total Transactions</div>
          <div className="stat-value">{stats.total_transactions}</div>
        </div>
        <div className="glass-card stat-card" style={{ borderColor: 'rgba(239, 68, 68, 0.3)' }}>
          <div style={{ color: 'var(--danger)' }}>Fraudulent</div>
          <div className="stat-value">{stats.fraudulent_transactions}</div>
        </div>
        <div className="glass-card stat-card">
          <div style={{ color: 'var(--text-secondary)' }}>Fraud Rate</div>
          <div className="stat-value">{stats.fraud_rate}%</div>
        </div>
      </div>

      <div className="grid-2">
        <div className="glass-card">
          <h2 style={{ marginBottom: '1.5rem' }}>Transaction Breakdown</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: 'none', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card" style={{ overflow: 'auto', maxHeight: '400px' }}>
          <h2 style={{ marginBottom: '1.5rem' }}>Recent Transactions</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>ID</th>
                <th style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Amount</th>
                <th style={{ padding: '0.75rem', color: 'var(--text-secondary)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '0.75rem' }}>{tx.transaction_id}</td>
                  <td style={{ padding: '0.75rem' }}>${tx.amount.toFixed(2)}</td>
                  <td style={{ padding: '0.75rem' }}>
                    <span className={`badge ${tx.is_fraud ? 'badge-danger' : 'badge-success'}`}>
                      {tx.is_fraud ? 'FRAUD' : 'CLEAN'}
                    </span>
                  </td>
                </tr>
              ))}
              {transactions.length === 0 && (
                <tr><td colSpan="3" style={{ padding: '1rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No transactions yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
