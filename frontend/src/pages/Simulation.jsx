import { useState } from 'react';
import { AlertCircle, CheckCircle } from 'lucide-react';
import api from '../api';

export default function Simulation() {
  const [formData, setFormData] = useState({
    amount: 150,
    merchant_category: 'groceries',
    transaction_hour: 14,
    distance_from_home: 5,
    is_high_risk_country: 0
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const categories = ['groceries', 'entertainment', 'dining', 'electronics', 'travel', 'crypto', 'utilities'];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.type === 'number' ? Number(e.target.value) : e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/api/transactions', formData);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div className="grid-2">
      <div>
        <h1 style={{ marginBottom: '1rem' }}>Simulate Transaction</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
          Enter transaction details to see if the Machine Learning model flags it as fraudulent.
        </p>

        <form onSubmit={handleSubmit} className="glass-card">
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Amount ($)</label>
              <input type="number" name="amount" className="form-input" value={formData.amount} onChange={handleChange} step="0.01" />
            </div>
            
            <div className="form-group">
              <label className="form-label">Merchant Category</label>
              <select name="merchant_category" className="form-input" value={formData.merchant_category} onChange={handleChange}>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Transaction Hour (0-23)</label>
              <input type="number" name="transaction_hour" className="form-input" value={formData.transaction_hour} onChange={handleChange} min="0" max="23" />
            </div>

            <div className="form-group">
              <label className="form-label">Distance from Home (miles)</label>
              <input type="number" name="distance_from_home" className="form-input" value={formData.distance_from_home} onChange={handleChange} step="0.1" />
            </div>

            <div className="form-group">
              <label className="form-label">High Risk Country</label>
              <select name="is_high_risk_country" className="form-input" value={formData.is_high_risk_country} onChange={handleChange}>
                <option value={0}>No</option>
                <option value={1}>Yes</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn" disabled={loading} style={{ width: '100%', marginTop: '1rem' }}>
            {loading ? 'Analyzing...' : 'Run Fraud Detection'}
          </button>
        </form>
      </div>

      <div>
        <h2 style={{ marginBottom: '1.5rem', opacity: result ? 1 : 0.5 }}>Analysis Result</h2>
        
        {result ? (
          <div className="glass-card" style={{ 
            borderColor: result.is_fraud ? 'rgba(239, 68, 68, 0.5)' : 'rgba(34, 197, 94, 0.5)',
            boxShadow: result.is_fraud ? '0 0 20px rgba(239, 68, 68, 0.1)' : '0 0 20px rgba(34, 197, 94, 0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              {result.is_fraud ? 
                <AlertCircle size={48} color="var(--danger)" /> : 
                <CheckCircle size={48} color="var(--success)" />
              }
              <div>
                <h3 style={{ color: result.is_fraud ? 'var(--danger)' : 'var(--success)' }}>
                  {result.is_fraud ? 'FRAUD DETECTED' : 'LEGITIMATE'}
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>TXN ID: {result.transaction_id}</p>
              </div>
            </div>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Fraud Probability Score</span>
                <span style={{ fontWeight: 'bold' }}>{(result.fraud_probability * 100).toFixed(1)}%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'var(--bg-color)', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ 
                  height: '100%', 
                  width: `${result.fraud_probability * 100}%`,
                  background: result.is_fraud ? 'var(--danger)' : 'var(--success)'
                }}></div>
              </div>
            </div>

            <div style={{ padding: '1rem', background: 'rgba(0,0,0,0.2)', borderRadius: '0.5rem', marginTop: '1.5rem' }}>
              <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Model Insights</h4>
              <p style={{ fontSize: '0.875rem' }}>
                {result.is_fraud 
                  ? "This transaction exhibits patterns consistent with historical fraud, likely due to a combination of high amount, unusual location, or timing."
                  : "This transaction aligns with typical user behavior and presents low risk."}
              </p>
            </div>
          </div>
        ) : (
          <div className="glass-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '300px', color: 'var(--text-secondary)' }}>
            Submit a transaction to see the analysis.
          </div>
        )}
      </div>
    </div>
  );
}
