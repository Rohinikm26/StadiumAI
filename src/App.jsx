import React, { useState } from 'react';
import ChatAssistant from './components/ChatAssistant';
import { MapPin, Navigation, Info, Utensils, Accessibility, Train } from 'lucide-react';

function App() {
  const [activeChip, setActiveChip] = useState(null);

  const handleChipClick = (action) => {
    setActiveChip(action);
    // In a full implementation, this would update the map or trigger a chat prompt
  };

  return (
    <div className="app-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="brand">
          <MapPin color="var(--primary)" />
          <span>StadiumAI <span style={{color: 'var(--text-muted)', fontSize: '1rem', fontWeight: 400}}>FIFA 2026</span></span>
        </div>
        <div className="nav-actions">
          <button className="glass-button">My Tickets</button>
          <button className="primary-button">SOS / Help</button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="main-content">
        
        {/* Interactive Map Area */}
        <section className="map-container glass-panel">
          
          <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
            <h2 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>Interactive Stadium Map</h2>
            
            {/* Quick Actions / Intent Buttons */}
            <div className="quick-actions">
              <button 
                className="action-chip" 
                style={{ borderColor: activeChip === 'gates' ? 'var(--primary)' : '' }}
                onClick={() => handleChipClick('gates')}
              >
                <Navigation size={14} style={{ display: 'inline', marginRight: '4px' }}/> Find Gates
              </button>
              <button 
                className="action-chip"
                style={{ borderColor: activeChip === 'food' ? 'var(--primary)' : '' }}
                onClick={() => handleChipClick('food')}
              >
                <Utensils size={14} style={{ display: 'inline', marginRight: '4px' }}/> Food & Beverage
              </button>
              <button 
                className="action-chip"
                style={{ borderColor: activeChip === 'accessibility' ? 'var(--primary)' : '' }}
                onClick={() => handleChipClick('accessibility')}
              >
                <Accessibility size={14} style={{ display: 'inline', marginRight: '4px' }}/> Accessibility
              </button>
              <button 
                className="action-chip"
                style={{ borderColor: activeChip === 'transport' ? 'var(--primary)' : '' }}
                onClick={() => handleChipClick('transport')}
              >
                <Train size={14} style={{ display: 'inline', marginRight: '4px' }}/> Transportation
              </button>
            </div>
          </div>

          {/* Map Visuals */}
          <div style={{ flex: 1, position: 'relative' }}>
            <div className="map-placeholder">
              <div className="map-overlay">
                <div className="stadium-pin"></div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.5)' }}>
                  MetLife Stadium
                </h3>
                <p style={{ color: 'var(--text-muted)', marginTop: '5px' }}>
                  {activeChip ? `Showing ${activeChip} on map...` : 'Interactive map ready. Ask the assistant for directions.'}
                </p>
                
                {/* Mock Live Alert */}
                <div style={{ 
                  marginTop: '30px', 
                  background: 'rgba(59, 130, 246, 0.2)', 
                  border: '1px solid rgba(59, 130, 246, 0.5)',
                  padding: '10px 20px',
                  borderRadius: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  backdropFilter: 'blur(10px)'
                }}>
                  <Info size={16} color="var(--secondary)"/>
                  <span style={{ fontSize: '0.9rem' }}>Post-match transit is running on schedule.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Chat Assistant Area */}
        <section className="chat-container">
          <ChatAssistant />
        </section>

      </main>
    </div>
  );
}

export default App;
