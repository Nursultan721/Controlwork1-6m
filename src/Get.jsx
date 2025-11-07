import { useState } from "react";
import { create } from "zustand";

        
const useContactsStore = create((set) => ({
  contacts: [],
  addContact: (name) =>
    set((state) => ({ contacts: [name, ...state.contacts] })),
  removeContact: (index) =>
    set((state) => ({ contacts: state.contacts.filter((_, i) => i !== index) })),
}));

export default function App() {
  const [inputValue, setInputValue] = useState("");
  const { contacts, addContact, removeContact } = useContactsStore();

  const handleAdd = () => {
    if (inputValue.trim() === "") return;
    addContact(inputValue);
    setInputValue("");

  };

  return (
    <div>
      <h1>Список контактов</h1>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Введите имя"
      />
      <button onClick={handleAdd}>Добавить</button>

      <ul>
        {contacts.map((contact, index) => (
          <li key={index}>
            {contact}
            <button onClick={() => removeContact(index)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
