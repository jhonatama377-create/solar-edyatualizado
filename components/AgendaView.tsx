
import React, { useState, useMemo } from 'react';
import type { CalendarEvent, Project, Deal } from '../types';
import { CalendarIcon } from './IconComponents';

const EventPill: React.FC<{ event: CalendarEvent, project?: Project | Deal }> = ({ event, project }) => {
    const eventColor = event.type === 'visita'
        ? 'bg-blue-100 text-blue-800'
        : 'bg-orange-100 text-orange-800';
    
    const title = project ? `${event.title} (${project.projectName})` : event.title;

    return (
        <div className={`text-xs px-2 py-0.5 rounded-md truncate ${eventColor}`} title={title}>
            {title}
        </div>
    );
};

export const AgendaView: React.FC<{ 
    events: CalendarEvent[], 
    projects: Project[], 
    deals: Deal[],
    onAddEvent: () => void 
}> = ({ events, projects, deals, onAddEvent }) => {
    const [currentDate, setCurrentDate] = useState(new Date());

    const { month, year, daysInMonth, firstDayOfMonth, monthName } = useMemo(() => {
        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 (Sun) - 6 (Sat)
        const monthName = currentDate.toLocaleString('pt-BR', { month: 'long' });
        return { month, year, daysInMonth, firstDayOfMonth, monthName };
    }, [currentDate]);
    
    const combinedProjects = useMemo(() => [...projects, ...deals], [projects, deals]);

    const eventsByDate = useMemo(() => {
        return events.reduce((acc, event) => {
            const date = event.start.split('T')[0];
            if (!acc[date]) {
                acc[date] = [];
            }
            acc[date].push(event);
            return acc;
        }, {} as Record<string, CalendarEvent[]>);
    }, [events]);

    const calendarGrid = useMemo(() => {
        const grid = [];
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Days from previous month
        for (let i = 0; i < firstDayOfMonth; i++) {
            grid.push({ key: `prev-${i}`, day: null, isCurrentMonth: false });
        }

        // Days of current month
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateString = date.toISOString().split('T')[0];
            grid.push({
                key: `current-${day}`,
                day,
                isCurrentMonth: true,
                isToday: date.getTime() === today.getTime(),
                events: eventsByDate[dateString] || [],
            });
        }
        
        // Fill remaining grid
        while (grid.length % 7 !== 0) {
            grid.push({ key: `next-${grid.length}`, day: null, isCurrentMonth: false });
        }

        return grid;
    }, [firstDayOfMonth, daysInMonth, month, year, eventsByDate]);

    const changeMonth = (delta: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + delta);
            return newDate;
        });
    };

    const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

    return (
        <div className="flex flex-col h-full bg-white rounded-xl shadow-md border border-slate-200">
             <div className="flex items-center justify-between p-4 border-b border-slate-200">
                <div className="flex items-center">
                    <button onClick={() => changeMonth(-1)} className="p-2 rounded-full hover:bg-slate-100">&lt;</button>
                    <h2 className="text-lg font-bold text-slate-800 capitalize w-32 text-center">{monthName} de {year}</h2>
                    <button onClick={() => changeMonth(1)} className="p-2 rounded-full hover:bg-slate-100">&gt;</button>
                </div>
                 <button
                    onClick={onAddEvent}
                    className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    <CalendarIcon className="w-5 h-5 mr-2 -ml-1" />
                    Agendar Evento
                </button>
            </div>
            <div className="grid grid-cols-7 flex-grow">
                {weekDays.map(day => (
                    <div key={day} className="text-center text-xs font-bold text-slate-500 uppercase py-2 border-b border-r border-slate-200">{day}</div>
                ))}
                {calendarGrid.map((cell, index) => (
                    <div key={cell.key} className={`p-2 flex flex-col border-b border-r border-slate-200 ${cell.isCurrentMonth ? 'bg-white' : 'bg-slate-50'} ${(index + 1) % 7 === 0 ? 'border-r-0' : ''} ${index >= calendarGrid.length - 7 ? 'border-b-0' : ''}`}>
                       {cell.day && (
                           <span className={`text-sm font-semibold mb-1 ${cell.isToday ? 'bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center' : 'text-slate-700'}`}>
                             {cell.day}
                           </span>
                       )}
                       <div className="space-y-1 overflow-y-auto flex-grow">
                        {cell.events?.map(event => (
                            <EventPill 
                                key={event.id} 
                                event={event} 
                                project={combinedProjects.find(p => p.id === event.linkedProjectId)}
                            />
                        ))}
                       </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
