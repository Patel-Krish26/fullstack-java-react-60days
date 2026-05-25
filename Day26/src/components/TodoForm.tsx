import { useState } from "react";

type Props = {
    onAdd: (text: string) => void;
};

function TodoForm({ onAdd }: Props) {

    const [text, setText] = useState("");

    function handleSubmit() {
        if (!text.trim()) return;

        onAdd(text);
        setText("");
    }

    return (
        <div className="flex justify-center gap-2 mt-4">

            <input
                className="p-2 text-black"
                placeholder="Enter todo..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button
                onClick={handleSubmit}
                className="bg-pink-500 px-4"
            >
                Add
            </button>

        </div>
    );
}

export default TodoForm;