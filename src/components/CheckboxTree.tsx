import { useState } from "react";

type Item = {
  id: string;
  label: string;
  children?: Item[];
};

const data: Item[] = [
  {
    id: "fruits",
    label: "Fruits",
    children: [
      { id: "apple", label: "Apple" },
      { id: "banana", label: "Banana" },
      { id: "orange", label: "Orange" },
    ],
  },
  {
    id: "vegetables",
    label: "Vegetables",
    children: [
      { id: "carrot", label: "Carrot" },
      { id: "potato", label: "Potato" },
    ],
  },
];

export default function CheckboxTree() {
  const [checked, setChecked] = useState<{ [key: string]: boolean }>({});
  const [indeterminate, setIndeterminate] = useState<{ [key: string]: boolean }>({});

  const updateState = (id: string, value: boolean, children?: Item[]) => {
   
    setChecked((prev) => ({ ...prev, [id]: value }));
    setIndeterminate((prev) => ({ ...prev, [id]: false }));

    
    if (children) {
      children.forEach((child) => updateState(child.id, value, child.children));
    }
  };

  const handleChildChange = (parent: Item) => {
    if (!parent.children) return;

    const allChecked = parent.children.every((c) => checked[c.id]);
    const someChecked = parent.children.some((c) => checked[c.id]);

    setChecked((prev) => ({ ...prev, [parent.id]: allChecked }));
    setIndeterminate((prev) => ({ ...prev, [parent.id]: !allChecked && someChecked }));
  };

  const handleSelectAll = (value: boolean) => {
    data.forEach((item) => updateState(item.id, value, item.children));
  };

  const renderCheckbox = (item: Item) => {
    const isChecked = checked[item.id] || false;
    const isIndeterminate = indeterminate[item.id] || false;

    return (
      <div key={item.id} className="ml-4">
        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            checked={isChecked}
            ref={(el) => {
              if (el) el.indeterminate = isIndeterminate;
            }}
            onChange={(e) => {
              updateState(item.id, e.target.checked, item.children);
              if (item.children) handleChildChange(item);
              data.forEach((d) => handleChildChange(d)); 
            }}
          />
          <span>{item.label}</span>
        </label>
        {item.children && (
          <div className="ml-6 mt-1 space-y-1">
            {item.children.map((child) => renderCheckbox(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow max-w-md mx-auto">
      <label className="flex items-center space-x-2 mb-4">
        <input
          type="checkbox"
          onChange={(e) => handleSelectAll(e.target.checked)}
          checked={data.every((d) => checked[d.id])}
          ref={(el) => {
            if (el) el.indeterminate =
              !data.every((d) => checked[d.id]) && data.some((d) => checked[d.id] || indeterminate[d.id]);
          }}
        />
        <span className="font-semibold">Select All</span>
      </label>
      {data.map((item) => renderCheckbox(item))}
    </div>
  );
}
