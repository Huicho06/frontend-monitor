import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function NodeHistory({ client_id, region, onClose }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    fetch(`/api/node/${client_id}/history?limit=10`)
      .then(res => res.json())
      .then(data => {
        const chartData = data.reverse().map(item => ({
          ...item,
          hora: new Date(item.reported_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'})
        }));
        setHistory(chartData);
      });
  }, [client_id]);

  return (
    <div style={{ 
      position: 'fixed', top: 0, right: 0, width: '450px', height: '100vh', 
      background: 'rgba(15, 15, 20, 0.95)', backdropFilter: 'blur(15px)',
      borderLeft: '1px solid rgba(0, 243, 255, 0.3)', boxShadow: '-10px 0 30px rgba(0,0,0,0.8)', 
      padding: '30px', zIndex: 1000, overflowY: 'auto', color: 'white'
    }}>
      <button onClick={onClose} style={{ float: 'right', background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#a1a1aa' }}>✖</button>
      <h2 style={{ color: '#00f3ff', marginBottom: '5px', textShadow: '0 0 10px rgba(0,243,255,0.4)' }}>ENLACE: {region.toUpperCase()}</h2>
      <p style={{ color: '#a1a1aa', fontSize: '14px', marginBottom: '30px', letterSpacing: '1px' }}>HISTORIAL DE MÉTRICAS RECIENTES</p>

      <div style={{ height: '250px', marginBottom: '30px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="hora" tick={{fontSize: 12, fill: '#a1a1aa'}} stroke="rgba(255,255,255,0.2)" />
            <YAxis domain={[0, 100]} tick={{fontSize: 12, fill: '#a1a1aa'}} stroke="rgba(255,255,255,0.2)" unit="%" />
            <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #00f3ff', color: 'white' }} />
            <Line type="monotone" dataKey="utilization" stroke="#00f3ff" strokeWidth={3} dot={{ r: 4, fill: '#00f3ff' }} name="Uso (%)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
        <thead>
          <tr style={{ color: '#00f3ff', textAlign: 'left', borderBottom: '1px solid rgba(0,243,255,0.3)' }}>
            <th style={{ padding: '10px' }}>HORA</th>
            <th style={{ padding: '10px' }}>USADO (GB)</th>
            <th style={{ padding: '10px' }}>IOPS</th>
          </tr>
        </thead>
        <tbody>
          {history.map((row, i) => (
            <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <td style={{ padding: '10px', color: '#a1a1aa' }}>{row.hora}</td>
              <td style={{ padding: '10px', fontWeight: 'bold', color: 'white' }}>{row.used_gb}</td>
              <td style={{ padding: '10px', color: '#a1a1aa' }}>{row.iops}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}