import { useDispatch } from "react-redux";
import { addToCart } from "../../store/cartSlice";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover"
        />
      </Link>

      <div className="p-4">
        <h2 className="text-lg font-semibold mb-1">
          {product.name}
        </h2>

        <p className="text-gray-500 text-sm mb-2">
          {product.category}
        </p>

        <div className="flex justify-between items-center mb-3">
          <span className="text-xl font-bold text-blue-600">
            ${product.price}
          </span>
          <span className="text-yellow-500 text-sm">
            ⭐ {product.rating}
          </span>
        </div>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
