import { product } from "../data/product.js"
import { Yulduz } from "../assets/icon/yulduz.jsx"
import { Link } from "react-router-dom";

export const Products = ({ limit }) => {
    const list = limit ? product.slice(0, limit) : product;

    return (
        <div className="grid grid-cols-4 gap-6 mt-10">
            {list.map((item) => (
                <div key={item.id} className="p-4 bg-[#f9f8f8] rounded-xl">
                    <Link to={`/shop-single/${item.id}`}>
                        <img
                            src={item.image}
                            alt={item.name}
                            className="h-81 w-84 object-contain mx-auto mb-4 bg-[#f9f8f8]"
                        />
                    </Link>
                    <h3 className="text-xl font-semibold">{item.name}</h3>
                    <div className="flex justify-between">
                        <p className="text-gray-600">{item.price}</p>
                        <div className="p-1 flex">
                            <Yulduz /><Yulduz /><Yulduz /><Yulduz /><Yulduz />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
