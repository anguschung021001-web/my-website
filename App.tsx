import React, { useState, useMemo } from 'react';
import { Hero } from './components/Hero';
import { TimelineCard } from './components/TimelineCard';
import { EventModal } from './components/EventModal';
import { MapView } from './components/MapView';
import { BottomNav } from './components/BottomNav';
import { ITINERARY_DATA } from './constants';
import { ItineraryEvent, DayKey } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<DayKey | 'map'>('day1');
  const [selectedEvent, setSelectedEvent] = useState<ItineraryEvent | null>(null);

  const currentData = useMemo(() => {
    if (activeTab === 'map') return null;
    return ITINERARY_DATA[activeTab];
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-900 pb-24 max-w-lg mx-auto shadow-2xl overflow-hidden relative border-x border-gray-100">
      
      {/* Dynamic Content */}
      {activeTab === 'map' ? (
        <MapView data={ITINERARY_DATA} />
      ) : (
        currentData && (
          <div className="animate-fade-in">
            <Hero dayData={currentData} />
            
            <div className="px-5 mt-6">
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-slate-50/95 backdrop-blur-sm z-10 py-4 border-b border-gray-100 transition-all">
                <h2 className="text-xl font-bold text-gray-800 tracking-tight">今日行程</h2>
                <span className="text-xs font-semibold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full border border-indigo-100 shadow-sm">
                  {currentData.events.length} 個活動
                </span>
              </div>

              <div className="flex flex-col space-y-0">
                {currentData.events.map((event, index) => (
                  <TimelineCard 
                    key={event.id} 
                    event={event} 
                    isLast={index === currentData.events.length - 1}
                    onClick={setSelectedEvent}
                  />
                ))}
              </div>
            </div>
          </div>
        )
      )}

      {/* Modal */}
      {selectedEvent && (
        <EventModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}

      {/* Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}