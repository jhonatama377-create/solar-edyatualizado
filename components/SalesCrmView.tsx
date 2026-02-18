import React, { useState } from 'react';
import type { Deal, SalesStatus } from '../types';
import { DealCard } from './DealCard';
import { SALES_STATUS_ORDER, salesStatusStyles } from '../constants';

interface SalesCrmViewProps {
  deals: Deal[];
  onWinDeal: (dealId: string) => void;
  onUpdateDealStatus: (dealId: string, newStatus: SalesStatus) => void;
}

interface DealColumnProps {
  status: SalesStatus;
  deals: Deal[];
  draggedDealId: string | null;
  isDragOver: boolean;
  onDragStart: (dealId: string) => void;
  onUpdateDealStatus: (dealId: string, newStatus: SalesStatus) => void;
  onWinDeal: (dealId: string) => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnter: () => void;
  onDragLeave: () => void;
  onDrop: () => void;
}

const DealColumn: React.FC<DealColumnProps> = ({ 
    status, deals, draggedDealId, isDragOver, 
    onDragStart, onUpdateDealStatus, onWinDeal,
    onDragOver, onDragEnter, onDragLeave, onDrop
}) => {
  const style = salesStatusStyles[status];
  const highlightClass = isDragOver ? 'bg-blue-100' : 'bg-slate-100';

  return (
    <div 
      className="flex-shrink-0 w-80"
      onDragOver={onDragOver}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
    >
      <div className={`flex flex-col h-full rounded-xl transition-colors duration-300 ${highlightClass}`}>
        <div className={`flex items-center justify-between p-3 rounded-t-xl sticky top-0 bg-slate-100 z-10`}>
          <div className="flex items-center">
            <span className={`w-3 h-3 mr-2 rounded-full ${style.dot}`}></span>
            <h2 className={`text-sm font-bold ${style.text}`}>{status.replace('_', ' ')}</h2>
          </div>
          <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${style.bg} ${style.text}`}>
            {deals.length}
          </span>
        </div>
        <div className="p-3 space-y-4 overflow-y-auto">
          {deals.length > 0 ? (
            deals.map(deal => (
              <DealCard 
                key={deal.id} 
                deal={deal}
                isDragging={draggedDealId === deal.id}
                onDragStart={onDragStart}
                onUpdateStatus={onUpdateDealStatus}
                onWinDeal={onWinDeal}
             />
            ))
          ) : (
            <div className="text-center text-sm text-slate-500 p-4 border-2 border-dashed border-slate-300 rounded-lg">
              Nenhuma negociação aqui.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


export const SalesCrmView: React.FC<SalesCrmViewProps> = ({ deals, onWinDeal, onUpdateDealStatus }) => {
  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<SalesStatus | null>(null);

  const dealsByStatus = React.useMemo(() => {
    return deals.reduce((acc, deal) => {
      const { status } = deal;
      if (!acc[status]) {
        acc[status] = [];
      }
      acc[status].push(deal);
      return acc;
    }, {} as Record<SalesStatus, Deal[]>);
  }, [deals]);

  const handleDragStart = (dealId: string) => {
    setDraggedDealId(dealId);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDragEnter = (status: SalesStatus) => {
    setDragOverStatus(status);
  };

  const handleDragLeave = () => {
    setDragOverStatus(null);
  };

  const handleDrop = (targetStatus: SalesStatus) => {
    if (!draggedDealId) return;

    const draggedDeal = deals.find(d => d.id === draggedDealId);
    if (draggedDeal && draggedDeal.status !== targetStatus) {
      onUpdateDealStatus(draggedDealId, targetStatus);
    }
    
    setDraggedDealId(null);
    setDragOverStatus(null);
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-grow overflow-x-auto pb-4">
        <div className="flex space-x-4 h-full">
          {SALES_STATUS_ORDER.map(status => (
            <DealColumn
              key={status}
              status={status}
              deals={dealsByStatus[status] || []}
              draggedDealId={draggedDealId}
              isDragOver={dragOverStatus === status}
              onDragStart={handleDragStart}
              onUpdateDealStatus={onUpdateDealStatus}
              onWinDeal={onWinDeal}
              onDragOver={handleDragOver}
              onDragEnter={() => handleDragEnter(status)}
              onDragLeave={handleDragLeave}
              onDrop={() => handleDrop(status)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};