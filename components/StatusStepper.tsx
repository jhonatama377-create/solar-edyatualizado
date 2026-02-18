
import React from 'react';
import type { ProjectStatus } from '../types';
import { CheckCircleIcon, XCircleIcon } from './IconComponents';

const STEPS: ProjectStatus[] = ['DOCUMENTOS', 'PROJETO', 'APROVADO', 'EM VISTORIA', 'HOMOLOGADA'];
const FAILED_STEP: ProjectStatus = 'VISTORIA REPROVADA';

export const StatusStepper: React.FC<{ currentStatus: ProjectStatus; onStatusChange: (status: ProjectStatus) => void }> = ({ currentStatus, onStatusChange }) => {
  const currentStepIndex = STEPS.indexOf(currentStatus);
  const isFailed = currentStatus === FAILED_STEP;

  const getStepClasses = (stepIndex: number) => {
    let base = 'flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm shrink-0 transition-all duration-300 ';
    
    if (isFailed) {
      if(STEPS[stepIndex] === 'EM VISTORIA') {
        return base + 'bg-red-500 text-white ring-4 ring-red-200';
      }
      if(stepIndex < STEPS.indexOf('EM VISTORIA')) {
          return base + 'bg-green-500 text-white';
      }
      return base + 'bg-slate-200 text-slate-500';
    }

    if (stepIndex < currentStepIndex) {
      return base + 'bg-green-500 text-white'; // Completed
    }
    if (stepIndex === currentStepIndex) {
      return base + 'bg-blue-600 text-white ring-4 ring-blue-200'; // Current
    }
    return base + 'bg-slate-200 text-slate-500'; // Upcoming
  };
  
  const getLineClasses = (stepIndex: number) => {
     let base = 'h-0.5 w-full transition-all duration-300 ';
     if(isFailed && stepIndex < STEPS.indexOf('EM VISTORIA')) {
         return base + 'bg-green-500';
     }
     if (stepIndex < currentStepIndex) return base + 'bg-green-500';
     return base + 'bg-slate-200';
  }

  return (
    <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
      <div className="flex items-center">
        {STEPS.map((step, index) => (
          <React.Fragment key={step}>
            <div className="flex flex-col items-center cursor-pointer" onClick={() => onStatusChange(step)}>
              <div className={getStepClasses(index)}>
                {currentStepIndex > index && !isFailed ? <CheckCircleIcon className="w-7 h-7" /> : index + 1}
              </div>
              <p className={`mt-2 text-xs text-center font-semibold ${currentStepIndex === index && !isFailed ? 'text-blue-600' : 'text-slate-600'}`}>{step}</p>
            </div>
            {index < STEPS.length - 1 && (
              <div className={getLineClasses(index)}></div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      <div className="mt-4 pt-4 border-t border-slate-200">
         <button 
           onClick={() => onStatusChange(FAILED_STEP)}
           className={`w-full flex items-center justify-center p-2 rounded-md text-sm font-semibold transition-colors ${
               isFailed 
               ? 'bg-red-100 text-red-700 border border-red-300' 
               : 'bg-white text-slate-600 border border-slate-300 hover:bg-red-50 hover:border-red-200'
           }`}
         >
            <XCircleIcon className="w-5 h-5 mr-2" />
            Vistoria Reprovada
         </button>
      </div>
    </div>
  );
};
