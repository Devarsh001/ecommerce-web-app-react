import { FaTrash } from "react-icons/fa";

const CartItem = ({ item, cart, updateCart }) => {
    const handleQuantity = (delta) => {
        const updatedCart = cart.map((c) =>
            c.id === item.id ? { ...c, quantity: Math.max(1, c.quantity + delta) } : c
        );
        updateCart(updatedCart);
    };

    const handleRemove = () => {
        const updatedCart = cart.filter((c) => c.id !== item.id);
        updateCart(updatedCart);
    };

    return (
        <div className="flex justify-between items-center border-b py-2">
            <p className="font-bold">{item.name}</p>
            <p>₹{item.price}</p>
            <div>
                <button onClick={() => handleQuantity(-1)} className="w-[18px] bg-slate-700 text-white rounded-sm">-</button>
                <span className="px-2">{item.quantity}</span>
                <button onClick={() => handleQuantity(1)} className="w-[18px] bg-slate-700 text-white rounded-sm">+</button>
            </div>
            <button onClick={handleRemove} className="bg-red-500 text-white p-1 rounded">
                <FaTrash size={16} />
            </button>
        </div>
    );
};

export default CartItem;
