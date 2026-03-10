import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { GripVertical } from 'lucide-react';

const initialData = {
  columns: {
    'mvp': {
      id: 'mvp',
      title: 'Escopo MVP',
      taskIds: ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9'],
    },
    'fase2': {
      id: 'fase2',
      title: 'Fase 2',
      taskIds: [],
    },
    'ideias': {
      id: 'ideias',
      title: 'Ideias / Backlog',
      taskIds: [],
    }
  },
  tasks: {
    't1': { id: 't1', content: 'Cadastro de usuários (Pais e Crianças)' },
    't2': { id: 't2', content: 'Login e autenticação segura' },
    't3': { id: 't3', content: 'Sistema de lições gamificadas' },
    't4': { id: 't4', content: 'Exercícios interativos (toque e voz)' },
    't5': { id: 't5', content: 'Sistema de pontuação e progresso' },
    't6': { id: 't6', content: 'Área exclusiva para os pais' },
    't7': { id: 't7', content: 'Painel administrativo' },
    't8': { id: 't8', content: 'Armazenamento em nuvem' },
    't9': { id: 't9', content: 'Banco de dados em tempo real' },
  },
  columnOrder: ['mvp', 'fase2', 'ideias'],
};

export default function KanbanScope() {
  const [data, setData] = useState(initialData);
  const [isMounted, setIsMounted] = useState(false);

  // Workaround for React 18 Strict Mode with react-beautiful-dnd / @hello-pangea/dnd
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const startCol = data.columns[source.droppableId as keyof typeof data.columns];
    const finishCol = data.columns[destination.droppableId as keyof typeof data.columns];

    // Reordering in the same column
    if (startCol === finishCol) {
      const newTaskIds = Array.from(startCol.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newCol = { ...startCol, taskIds: newTaskIds };
      setData({
        ...data,
        columns: { ...data.columns, [newCol.id]: newCol }
      });
      return;
    }

    // Moving from one column to another
    const startTaskIds = Array.from(startCol.taskIds);
    startTaskIds.splice(source.index, 1);
    const newStart = { ...startCol, taskIds: startTaskIds };

    const finishTaskIds = Array.from(finishCol.taskIds);
    finishTaskIds.splice(destination.index, 0, draggableId);
    const newFinish = { ...finishCol, taskIds: finishTaskIds };

    setData({
      ...data,
      columns: {
        ...data.columns,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      }
    });
  };

  if (!isMounted) return null;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid md:grid-cols-3 gap-6">
        {data.columnOrder.map((columnId) => {
          const column = data.columns[columnId as keyof typeof data.columns];
          const tasks = column.taskIds.map(taskId => data.tasks[taskId as keyof typeof data.tasks]);

          return (
            <div key={column.id} className="bg-zinc-900/40 rounded-3xl border border-zinc-800/50 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-zinc-800/50 bg-zinc-900/80 flex items-center justify-between">
                <h3 className="font-bold text-white">{column.title}</h3>
                <span className="bg-zinc-800 text-zinc-400 text-xs font-bold px-2 py-1 rounded-full">
                  {tasks.length}
                </span>
              </div>
              
              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`flex-1 p-4 min-h-[200px] transition-colors ${snapshot.isDraggingOver ? 'bg-blue-500/5' : ''}`}
                  >
                    <div className="space-y-3">
                      {tasks.map((task, index) => (
                        // @ts-expect-error - React requires key, but DraggableProps types don't explicitly include it
                        <Draggable key={task.id} draggableId={task.id} index={index}>
                          {(provided, snapshot) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className={`bg-zinc-800/80 p-4 rounded-xl border flex items-start gap-3 group ${
                                snapshot.isDragging 
                                  ? 'border-blue-500 shadow-[0_0_20px_rgba(37,99,235,0.2)] z-50' 
                                  : 'border-zinc-700/50 hover:border-zinc-600'
                              }`}
                              style={{
                                ...provided.draggableProps.style,
                              }}
                            >
                              <GripVertical className="w-5 h-5 text-zinc-500 shrink-0 mt-0.5 group-hover:text-zinc-300 transition-colors cursor-grab active:cursor-grabbing" />
                              <span className="text-zinc-200 text-sm leading-snug">{task.content}</span>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  </div>
                )}
              </Droppable>
            </div>
          );
        })}
      </div>
    </DragDropContext>
  );
}
