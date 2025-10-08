import React, { useContext } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Context } from "./context";
import "./telp.css";

function SortableItem({ id, content }) {
  console.log("SortableItem received id:", id);
  const { attributes, listeners, setNodeRef, transform } = useSortable({ id });

  const style = { transform: CSS.Transform.toString(transform) };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="card"
      {...attributes}
      {...listeners}
    >
      {content}
    </li>
  );
}

export default function List() {
  const { datas, setDatas } = useContext(Context);

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (active.id !== over?.id) {
      const oldIndex = datas.findIndex((item) => item.id === active.id);
      const newIndex = datas.findIndex((item) => item.id === over.id);
      console.log("oldindex", oldIndex);
      console.log("newindex", newIndex);
      const reordered = arrayMove(datas, oldIndex, newIndex).map((item, i) => ({
        ...item,
        indexId: i,
      }));
      setDatas(reordered);
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={datas.map((item) => item.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="list">
          {datas.map((item) => (
            <SortableItem key={item.id} id={item.id} content={item.list} />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  );
}
