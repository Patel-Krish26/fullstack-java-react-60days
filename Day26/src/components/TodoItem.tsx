type Props = {
    id: number;
    text: string;
    completed: boolean;
    onDelete: (id: number) => void;
    onToggle: (id: number) => void;
};

function TodoItem({ id, text, completed, onDelete, onToggle }: Props) {

    return (
        <div className="bg-gray-900 text-white p-3 m-2 flex justify-between w-80">

            <span className={completed ? "line-through text-gray-400" : ""}>
                {text}
            </span>

            <div>
                <button onClick={() => onToggle(id)}>done</button>&nbsp;&nbsp;&nbsp;
                <button onClick={() => onDelete(id)}>delete</button>
            </div>

        </div>
    );
}

export default TodoItem;