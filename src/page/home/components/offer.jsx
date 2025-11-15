import { Strelka2 } from "../../../assets/icon/strelka2.jsx";
import { Products } from "../../../components/products";

export const Offer = () => {
    return (
        <section className="bg-(--color-box)">
            <div className="container py-50 pl-65">
                <h2 className="font-family-third  w-100 text-[36px] text-[#7eb693]">Offer</h2>
                <div className="flex justify-between">
                    <p className="text-white w-200 text-[50px] font-bold">We Offer Organic For You</p>
                    <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#efd372]'>
                        <button className="text-[20px]  text-[#274c5b] font-bold hover:cursor-pointer  ">Explore Now</button>
                        <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                    </div>
                </div>
                <div>
                    <Products limit={4} />
                </div>

            </div>
        </section>
    )
}