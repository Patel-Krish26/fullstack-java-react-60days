type Props = {
    title: string;
    price: number;
};

function Card({ title, price }: Props) {
    return (
        <div className="bg-gray-900 p-4 rounded w-60 m-2 text-white">
            <h2>{title}</h2>
            <p>₹ {price}</p>
        </div>
    );
}

export default Card;