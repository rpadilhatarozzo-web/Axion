import React from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, useDroppable } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import TaskCard from './TaskCard';

export const TASK_STATUSES = ['Backlog', 'A Fazer', 'Em Andamento', 'Revisão', 'Concluído'];

const COLUMN_COLORS = {
  'Backlog': 'bg-slate-500',
  'A Fazer': 'bg-blue-400',
  'Em Andamento': 'bg-axion-purple',
  'Revisão': 'bg-amber-400',
  'Concluído': 'bg-emerald-400'
};

function KanbanColumn({ status, tasks = [], projects = [], onSelectTask, onToggleComplete, onDeleteTask }) {
  const { setNodeRef, isOver } = useDroppable({
    id: status
  });

  const bulletColor = COLUMN_COLORS[status] || 'bg-slate-500';

  return (
    <div
      ref={setNodeRef}
      className={`flex flex-col w-72 shrink-0 min-h-[500px] bg-axion-secondary/30 border rounded-2xl p-4 transition-all select-none ${
        isOver
          ? 'bg-axion-blue/5 border-axion-blue/35 shadow-lg shadow-axion-blue/2'
          : 'border-slate-800/80 hover:border-slate-800'
      }`}
    >
      {/* Column Header */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${bulletColor} shrink-0`} />
          <h4 className="font-extrabold text-[11px] text-slate-200 tracking-wider uppercase">{status}</h4>
        </div>
        <span className="text-[10px] bg-slate-900 border border-slate-850 font-extrabold text-slate-400 px-2 py-0.5 rounded-md">
          {tasks.length}
        </span>
      </div>

      {/* Sortable tasks list container */}
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        <div className="flex-1 flex flex-col gap-3 overflow-y-auto max-h-[62vh] pr-1 scrollbar select-none">
          {tasks.length === 0 ? (
            <div className="flex-1 flex items-center justify-center border border-dashed border-slate-850/70 rounded-2xl p-6 text-center text-[10px] text-slate-650 font-semibold leading-relaxed">
              Arraste tarefas aqui
            </div>
          ) : (
            tasks.map((task) => {
              const project = projects.find(p => p.id === task.projectId);
              return (
                <TaskCard
                  key={task.id}
                  task={task}
                  project={project}
                  onClick={onSelectTask}
                  onToggleComplete={onToggleComplete}
                  onDelete={onDeleteTask}
                />
              );
            })
          )}
        </div>
      </SortableContext>
    </div>
  );
}

export default function KanbanBoard({ tasks = [], projects = [], onSelectTask, onMoveTask, onToggleComplete, onDeleteTask }) {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5
      }
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    const draggedTaskId = active.id;
    const targetStageId = over.id;

    if (TASK_STATUSES.includes(targetStageId)) {
      onMoveTask(draggedTaskId, targetStageId);
    } else {
      const targetTask = tasks.find((t) => t.id === targetStageId);
      if (targetTask && targetTask.status) {
        onMoveTask(draggedTaskId, targetTask.status);
      }
    }
  };

  const getTasksByStatus = (status) => {
    return tasks.filter((t) => t.status === status);
  };

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <div className="flex gap-5 overflow-x-auto pb-4 pt-1 w-full scrollbar select-none">
        {TASK_STATUSES.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={getTasksByStatus(status)}
            projects={projects}
            onSelectTask={onSelectTask}
            onToggleComplete={onToggleComplete}
            onDeleteTask={onDeleteTask}
          />
        ))}
      </div>
    </DndContext>
  );
}
