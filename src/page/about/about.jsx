import { Pochta } from "../../assets/icon/pochta"
import { Qahfa } from "../../assets/icon/qahfa"
import { Strelka2 } from "../../assets/icon/strelka2"
import { PagesBgr } from "../../assets/pagesBgr"
import subscribe from "../../assets/image/subscribe.png"


import rasm1 from "../../assets/image/about2.png"
import odam1 from "../../assets/about/odam1.png"
import odam2 from "../../assets/about/odam2.png"
import odam3 from "../../assets/about/odam3.png"
import pages from "../../assets/image/about1.png"

import about3 from "../../assets/image/about3.png"
import savat from "../../assets/about/savat.svg"
import { Products } from "../../components/products"
import { Instagram } from "../../assets/footer/instagram"
import { Facebbok } from "../../assets/footer/facebbok"
import { Twitr } from "../../assets/footer/twitr"

export const About = () => {
  return (
    <about>
      <PagesBgr bg={pages} title="About Us"/>

      <section className="flex h-[1067px] ml-8">
        <img className="" src={rasm1} alt="" />
        <div className='pt-[186px] pl-4'>
          <p className="font-family-third text-[36px] text-[#68a47f] mb-2">About Us</p>
          <h2 className=" text-[50px] w-[702px] font-bold text-[#274c5b] mb-5">
            We do Creative
            Things for Success
          </h2>
          <p className="w-[690px] text-[18px]">Simply dummy text of the printing and typesetting industry. Lorem had ceased to
            been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.</p>

          <div className="flex mt-12 mb-7 gap-5  items-center">
            <div className="rounded-2xl bg-gray-100 p-7"> <Qahfa /></div>
            <div>
              <h2 className="color-box text-[25px] font-bold">Organic Foods Only</h2>
              <p className="text-[18px] w-[440px]">Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
            </div>
          </div>
          {/* qahfa */}
          <div className="flex mt-12 mb-7 gap-5  items-center">
            <div className="rounded-2xl bg-gray-100 p-7"> <Pochta /></div>
            <div>
              <h2 className="color-box text-[25px] font-bold"> Quality Standards</h2>
              <p className="text-[18px] w-[440px]">Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
            </div>
          </div>

          <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[226px] h-20 bg-[#274c5b] text-white mt-11'>
            <button className="text-[20px]   font-bold hover:cursor-pointer  ">Explore More</button>
            <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
          </div>
        </div>
      </section>

      {/* 2-qator */}

      <section className="container mx-auto py-20">

        <div className="flex gap-16 items-center mb-28">
          <div className="max-w-[671px]">
            <p className="font-family-third text-[36px] text-[#68a47f] mb-2">About Us</p>

            <h2 className="text-[50px] font-bold text-[#274c5b] leading-[120%] mb-6">
              We do Creative<br />Things for Success
            </h2>

            <p className="text-[18px] leading-[165%] mb-10 text-[#525c60]">
              Simply dummy text of the printing and typesetting industry. Lorem had ceased to
              been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
            </p>

            <div className="mb-6">
              <h3 className="text-[22px] font-bold p-6 rounded-full bg-[#ececec] inline-block">
                100% Natural Product
              </h3>
              <p className="text-[18px] leading-[165%] mt-2 ml-4 text-[#525c60] max-w-[480px]">
                Simply dummy text of the printing and typesetting industry Lorem Ipsum
              </p>
            </div>

            <div>
              <h3 className="text-[22px] font-bold p-6 rounded-full bg-[#ececec] inline-block">
                Increases resistance
              </h3>
              <p className="text-[18px] leading-[165%] mt-2 ml-4 text-[#525c60] max-w-[480px]">
                Simply dummy text of the printing and typesetting industry Lorem Ipsum
              </p>
            </div>
          </div>

          <img className="h-[690px] rounded-3xl" src={about3} alt="About image" />
        </div>

        <div className="flex justify-center gap-8 mb-10">
          {[
            { title: "Return Policy" },
            { title: "100% Fresh" },
            { title: "Support 24/7" },
            { title: "Secured Payment" },
          ].map((item, idx) => (
            <div key={idx}
              className="w-[257px] h-[335px] flex flex-col items-center text-center shadow-lg bg-white rounded-2xl hover:scale-105 transition duration-300"
            >
              <img className="mb-4 mt-10 rounded-2xl p-6 bg-[#f0f7f2]" src={savat} alt="" />
              <h2 className="text-[25px] font-bold text-[#274c5b] mb-3">{item.title}</h2>
              <p className="text-[18px] leading-[165%] text-[#525c60] px-5">
                Simply dummy text of the printing typesetting industry.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-qator */}

      <section className="container mb-50 mt-[177px]">

        
        <div className="max-w-[671px] mx-auto text-center">
          <p className="font-family-third text-[36px] text-[#68a47f] mb-2">Team</p>

          <h2 className="text-[50px] font-bold text-[#274c5b] leading-[120%] mb-6">
            Our Organic Experts
          </h2>

          <p className="text-[18px] leading-[165%] mb-10 text-[#525c60]">
            Simply dummy text of the printing and typesetting industry. Lorem had ceased to
            been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley.
          </p>
        </div>

        
        <div className="flex gap-7 justify-center">

        
          <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:-translate-y-2 duration-300 w-[449px]">
            <img className="w-[449px] h-[485px] object-cover" src={odam1} alt="" />
            <h3 className="text-[#274c5b] font-bold text-[25px] mt-6 mb-1 px-8">Giovani Bacardo</h3>
            <div className="flex items-center justify-between px-8 pb-6 pt-2">
              <p className="font-family-third text-[22px] text-[#68a47f]">Farmer</p>
              <div className="flex gap-4"><Instagram /> <Facebbok /> <Twitr /></div>
            </div>
          </div>

          
          <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:-translate-y-2 duration-300 w-[449px]">
            <img className="w-[449px] h-[485px] object-cover" src={odam2} alt="" />
            <h3 className="text-[#274c5b] font-bold text-[25px] mt-6 mb-1 px-8">Marianne Loreno</h3>
            <div className="flex items-center justify-between px-8 pb-6 pt-2">
              <p className="font-family-third text-[22px] text-[#68a47f]">Designer</p>
              <div className="flex gap-4"><Instagram /> <Facebbok /> <Twitr /></div>
            </div>
          </div>

          
          <div className="bg-white shadow-md rounded-2xl overflow-hidden hover:-translate-y-2 duration-300 w-[449px]">
            <img className="w-[449px] h-[485px] object-cover" src={odam3} alt="" />
            <h3 className="text-[#274c5b] font-bold text-[25px] mt-6 mb-1 px-8">Riga Pelore</h3>
            <div className="flex items-center justify-between px-8 pb-6 pt-2">
              <p className="font-family-third text-[22px] text-[#68a47f]">Farmer</p>
              <div className="flex gap-4"><Instagram /> <Facebbok /> <Twitr /></div>
            </div>
          </div>

        </div>

      </section>



      {/* 4-qator */}


      <section className="bg-(--color-box)">
        <div className="container py-50 pl-65 flex flex-col items-center text-center">
          <h2 className="font-family-third text-[36px] text-[#7eb693] mb-2">
            About Us
          </h2>

          <p className="text-white text-[50px] font-bold mb-10">
            What We Offer for You
          </p>

          <div className="w-full flex justify-center">
            <Products limit={4} />
          </div>
        </div>
      </section>



      {/* 4-qator */}

      <section className="container w-[1400px] pb-[117px] mt-35">
        <div>
          <img src={subscribe} alt="" />
        </div>
      </section>


    </about>

  )
}