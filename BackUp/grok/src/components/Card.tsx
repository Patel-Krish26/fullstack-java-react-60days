
// Card Component
// Receives data using PROPS

type CardProps = {
    title: string;
    price: number;
};

function Card({ title, price }: CardProps) {
    return (
        <div className="bg-gray-900 text-white p-4 rounded-lg w-60 m-2">

            {/* Product Title */}
            <h2 className="text-xl text-pink-400">
                {title}
            </h2>

            {/* Product Price */}
            <p className="mt-2">
                ₹ {price}
            </p>

        </div>
    );
}

export default Card;