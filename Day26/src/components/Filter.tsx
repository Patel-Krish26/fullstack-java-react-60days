type Props = {
    setFilter: (value: string) => void;
};

function Filter({ setFilter }: Props) {
    return (
        <div className="flex justify-center gap-4 mt-4">

            <button onClick={() => setFilter("all")}>All</button>
            <button onClick={() => setFilter("completed")}>Completed</button>
            <button onClick={() => setFilter("pending")}>Pending</button>

        </div>
    );
}

export default Filter;