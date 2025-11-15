import { Products } from "../../components/products"
import subscribe from "../../assets/image/subscribe.png"
import { useParams } from "react-router-dom";
import { product } from "../../data/product.js";
import { Yulduz } from "../../assets/icon/yulduz.jsx";
import { Strelka2 } from "../../assets/icon/strelka2.jsx";
import { PagesBgr } from "../../assets/pagesBgr.jsx";

import page from "../../assets/anorlar.png"



export const ShopSingle = () => {
  const { id } = useParams();
  const data = product.find((item) => item.id == id);

  if (!data) {
    return <h1 className="text-center mt-24 text-3xl font-bold">Product Not Found</h1>;
  }


  return (
    <shopsingle>

      <PagesBgr bg={page} title="Shop Single" />

      <section className="container py-20  mt-33">
        <div className="flex gap-16 ">
          <div className="">
            <img
              src={data.image}
              alt={data.name}
              className="w-[591px] rounded-2xl  "
            />
          </div>

          <div className="mt-26 mb-26">
            <h1 className="text-[45px] font-bold mb-4 text-(--color-box) ">{data.name}</h1>
            <div className="flex mb-2"><Yulduz /><Yulduz /><Yulduz /><Yulduz /><Yulduz /></div>
            <p className="text-[30px] text-[#274c5b] font-semibold mb-5">
              {data.price}
            </p>

            <p className="text-[18px] leading-[165%] text-[#525c60] max-w-[550px] mb-10">
              Simply dummy text of the printing and typesetting industry. Lorem had ceased to been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
            </p>

            <div className="flex items-center justify-between">
              <h2 className="text-[20px] text-(--color-box) font-bold">Quantity:</h2>
              <p className=" px-15 py-7 rounded-2xl border w-[134px] font-bold">1</p>
              <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[226px] h-20 bg-[#274c5b] text-white'>
                <button className="text-[20px]   font-bold hover:cursor-pointer  ">Add To Cart</button>
                <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-qism */}

      <section className="container flex flex-col items-center justify-center">
        <div className="flex gap-5 mt-22">
          <div className='flex items-center justify-center px-8 py-7 rounded-2xl gap-2.5 w-[363px] h-20 bg-[#274c5b] text-white'>
            <button className="text-[20px]   font-bold hover:cursor-pointer  ">Product Description</button>
          </div>
          <div className='flex items-center justify-center px-8 py-7 rounded-2xl gap-2.5 w-[363px] h-20 bg-[#eff6f1] '>
            <button className="text-[20px]   font-bold hover:cursor-pointer  ">Additional Info</button>
          </div>
        </div>
        <p className="w-[1137px] text-[18px] mt-7 mb-35">Welcome to the world of natural and organic. Here you can discover the bounty of nature. We have grown on the principles of health, ecology, and care. We aim to give our customers a healthy chemical-free meal for perfect nutrition. It offers about 8–10% carbs. Simple sugars — such as glucose and fructose — make up 70% and 80% of the carbs in raw.

        </p>
        
      </section>

      <section className="container">
        <h2 className="text-center text-[50px] font-bold mb-10 text-(--color-box)">Related Products</h2>
        <Products limit={4} />
      </section>
      <section className="container w-[1400px] pb-[117px] mb-30 mt-35">
        <div>
          <img src={subscribe} alt="" />
        </div>
      </section>

    </shopsingle>
  )
}