import React from 'react';
import { TIMELINE_EVENTS } from '../constants';
import { Clock, MapPin } from 'lucide-react';

const Timeline: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-serif font-bold text-earth-900 mb-8 text-center">A New Timeline of Humanity</h2>
      <p className="text-center text-earth-700 mb-12 max-w-2xl mx-auto">
        The book argues that history is not a linear progression from bands to tribes to chiefdoms to states. 
        Instead, it is a history of experimentation, play, and often the conscious rejection of hierarchy.
      </p>

      <div className="relative border-l-2 border-earth-300 ml-4 md:ml-1/2 space-y-12 pb-12">
        {TIMELINE_EVENTS.map((event, index) => (
          <div key={index} className="relative pl-8 md:pl-0">
            
            {/* Dot on the line */}
            <div className="absolute top-0 left-[-9px] md:left-1/2 md:-ml-[9px] w-5 h-5 rounded-full bg-earth-600 border-4 border-earth-100 shadow-sm z-10"></div>
            
            {/* Content Container */}
            <div className={`md:flex justify-between items-start w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
              
              {/* Spacer for alternate side */}
              <div className="hidden md:block w-5/12"></div>
              
              {/* Card */}
              <div className={`bg-white p-6 rounded-lg border border-earth-200 shadow-sm hover:shadow-md transition-shadow w-full md:w-5/12 mt-4 md:mt-0 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                <div className={`flex items-center gap-2 text-earth-600 font-bold mb-2 ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  <Clock size={16} />
                  <span>{event.year}</span>
                </div>
                
                <h3 className="text-xl font-serif font-bold text-earth-800 mb-1">{event.site}</h3>
                <div className={`flex items-center gap-1 text-xs text-clay-600 uppercase tracking-wider font-semibold mb-3 ${index % 2 === 0 ? 'md:justify-end' : 'md:justify-start'}`}>
                  <MapPin size={12} />
                  {event.theme}
                </div>
                
                <p className="text-earth-700 leading-relaxed text-sm">
                  {event.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;
