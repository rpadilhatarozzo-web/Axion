import React from 'react';
import { DndContext, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { CRM_STATUSES } from '../../data/crm';
import PipelineColumn from './PipelineColumn';

export default function Pipeline({ leads = [], onSelectLead, onMoveLead }) {
  // Configure PointerSensor with a small activation constraint
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5 // 5px movement required to trigger drag (prevents conflicts with onClick)
      }
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const draggedLeadId = active.id;
    const targetStageId = over.id; // Droppable ID corresponds to the column status name

    // If dropped over a column (which has status as ID)
    if (CRM_STATUSES.includes(targetStageId)) {
      onMoveLead(draggedLeadId, targetStageId);
    } else {
      // If dropped over another card, find that card's column/status
      const targetLead = leads.find((l) => l.id === targetStageId);
      if (targetLead && targetLead.status) {
        onMoveLead(draggedLeadId, targetLead.status);
      }
    }
  };

  // Group leads by status/stage
  const getLeadsByStatus = (status) => {
    return leads.filter((l) => l.status === status);
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex gap-5 overflow-x-auto pb-4 pt-1 w-full scrollbar select-none">
        {CRM_STATUSES.map((status) => (
          <PipelineColumn
            key={status}
            title={status}
            status={status}
            leads={getLeadsByStatus(status)}
            onSelectLead={onSelectLead}
          />
        ))}
      </div>
    </DndContext>
  );
}
