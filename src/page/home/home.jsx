import im2 from "../../assets/image/natural.png"
import im3 from "../../assets/image/offer.png"
import im4 from "../../assets/image/mandarin.png"
import im5 from "../../assets/image/bgraund3.png"
import qiz from "../../assets/qiz.jpg"
import news1 from "../../assets/image/news1.png"
import news2 from "../../assets/image/news2.png"
import subscribe from "../../assets/image/subscribe.png"


import nuqta from "../../assets/icon/nuqta.svg"
import odamcha from "../../assets/icon/odamcha.svg"


import { Banner } from './components/banner'
import { Strelka2 } from "../../assets/icon/strelka2"
import { Qahfa } from "../../assets/icon/qahfa"
import { Pochta } from "../../assets/icon/pochta"
import { Products } from "../../components/products"
import { Yulduz } from "../../assets/icon/yulduz"
import { Nuqtalar } from "../../assets/icon/nuqtalar"
import { Offer } from "./components/offer"
import { Organik } from "./components/organik"
import { Organik_3 } from "./components/3organik"

export const Home = () => {
    return (
        <div >
            {/* 1-qism */}

            <Banner />

            {/* 2-0qator */}
            <section className='container flex  gap-9 mt-[154px] mb-[190px] w-[1400px] h-[367px]'>
                <div className="w-full  bg-cover bg-center "
                    style={{ backgroundImage: `url(${im2})` }}>
                    <p className="font-family-third text-[32px] text-[#68a47f] mb-2">100% Natural Food</p>
                    <h2 className=" text-[40px] w-[522px] font-bold text-[#274c5b] mb-5">
                        Choose the best  healthier way of life
                    </h2>

                </div>
                <div className="w-full  bg-cover bg-center "
                    style={{ backgroundImage: `url(${im3})` }}>
                    <p className="font-family-third text-[32px] text-[#68a47f] mb-2">100% Natural Food</p>
                    <h2 className=" text-[40px] w-[522px] font-bold text-[#274c5b] mb-5">
                        Choose the best  healthier way of life
                    </h2>

                </div>

            </section>
            {/* 3-qatorrrrr */}
            <section className="flex h-[1067px] ml-8">
                <img className="" src={im4} alt="" />
                <div className='pt-[186px] pl-4'>
                    <p className="font-family-third text-[36px] text-[#68a47f] mb-2">About Us</p>
                    <h2 className=" text-[50px] w-[702px] font-bold text-[#274c5b] mb-5">
                        We Believe in Working Accredited Farmers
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

                    <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#274c5b] text-white mt-11'>
                        <button className="text-[20px]   font-bold hover:cursor-pointer  ">Shop Now</button>
                        <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                    </div>
                </div>
            </section>

            {/* 4-qator */}

            <section className="container flex flex-col items-center ">
                <div className="text-center mt-44">
                    <p className="font-family-third text-[36px] text-[#68a47f] mb-2">Categories</p>
                    <h2 className=" text-[50px] w-[702px] font-bold text-[#274c5b] mb-5 ">
                        Our Products
                    </h2>
                </div>


                <Products limit={8} />


                <div className='flex items-center justify-center mt-30 px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#274c5b] text-white mb-50'>
                    <button className="text-[20px]   font-bold hover:cursor-pointer  "> Load More</button>
                    <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                </div>
            </section>
            {/* 5-qator */}
            <section className="w-full  bg-cover bg-center "
                style={{ backgroundImage: `url(${im5})` }}>
                <div className="flex flex-col items-center ">
                    <div className="flex flex-col items-center justify-center mb-51">
                        <p className="font-family-third text-[36px] text-[#68a47f] mb-2"> Testimonial</p>
                        <h2 className=" text-[50px] w-[800px] font-bold text-[#274c5b] mb-15">
                            What Our Customer Saying?
                        </h2>
                        <img className="rounded-full mb-5" src={qiz} alt="" />
                        <div className="p-1 flex mb-6 w-[126px] h-[26px] items-center justify-center">
                            <Yulduz /><Yulduz /><Yulduz /><Yulduz /><Yulduz />
                        </div>
                        <p className="mb-5 w-[780px] text-center">Simply dummy text of the printing and typesetting industry. Lorem Ipsum simply dummy text of the printing and typesetting industry. Lorem Ipsum has been.</p>
                        <h3 className="text-[25px] text-[#274c5b] font-bold">Sara Taylor</h3>
                        <p className="mb-5">Consumer</p>
                        <img src={nuqta} alt="" />
                    </div>
                    <div className="flex gap-15 mb-44">
                        <div className="border-[5px] border-[#7eb693] rounded-full w-[211px] h-[211px] flex flex-col items-center justify-center">
                            <h2 className="text-[50px] font-bold">100%</h2>
                            <p className="text-[18px]">Organic</p>
                        </div>

                        <div className="border-[5px] border-[#7eb693] rounded-full w-[211px] h-[211px] flex flex-col items-center justify-center">
                            <h2 className="text-[50px] font-bold">285</h2>
                            <p className="text-[18px]">Active Product</p>
                        </div>

                        <div className="border-[5px] border-[#7eb693] rounded-full w-[211px] h-[211px] flex flex-col items-center justify-center">
                            <h2 className="text-[50px] font-bold">350+</h2>
                            <p className="text-[18px]">Organic Orchads</p>
                        </div>

                        <div className="border-[5px] border-[#7eb693] rounded-full w-[211px] h-[211px] flex flex-col items-center justify-center">
                            <h2 className="text-[50px] font-bold">25+</h2>
                            <p className="text-[18px]">Years of Farming</p>
                        </div>
                    </div>

                </div>
            </section>

            {/* 6-qator */}

            <Offer />

            {/* 7-Qator */}

            <Organik />

            {/* 8-qator */}

            <Organik_3 />

            {/* 9-qator */}
            <section>
                <div className="container w-[1400px] py-50 pl-65">
                    <h2 className="font-family-third  w-100 text-[36px] text-[#7eb693]">News</h2>
                    <div className="flex justify-between">
                        <p className="w-200 text-[50px] font-bold">Discover weekly content about organic food, & more</p>
                        <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-white border-3'>
                            <button className="text-[20px]  text-[#274c5b] font-bold hover:cursor-pointer  ">More News</button>
                            <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                        </div>
                    </div>
                    <div className="flex gap-12 justify-between">  
                        <div className="mt-16">
                            <div className="relative z-10 border w-20 h-20 rounded-full py-4 px-6 bg-white font-bold text-[px] text-center -mb-[123px] ml-8 ">
                                <p >25</p>
                                <p>Now</p>

                            </div>
                            <img className="w-[677px] h-[592px]" src={news1} alt="" />
                            <div className="px-[57px] pt-12 pb-15 rounded-3xl  w-153 m-8 -mt-[267px] bg-white relative z-10">
                                <div className="flex mb-4 gap-3">
                                    <img src={odamcha} alt="" />
                                    <p className="text-[18px]">By Rachi Card</p>
                                </div>

                                <h3 className="w-200 text-[25px] font-bold">The Benefits of Vitamin D & How to Get It</h3>
                                <p className="text-[18px]"> Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
                                <div className='flex items-center px-8 py-7  m-4 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#efd372] '>
                                    <button className="text-[20px]  text-[#274c5b] font-bold hover:cursor-pointer  ">More News</button>
                                    <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-16">
                            <div className="relative z-10 border w-20 h-20 rounded-full py-4 px-6 bg-white font-bold text-[px] text-center -mb-[123px] ml-8 ">
                                <p >25</p>
                                <p>Now</p>

                            </div>
                            <img className="w-[677px] h-[592px]" src={news2} alt="" />
                            <div className="px-[57px] pt-12 pb-15 rounded-3xl  w-153 m-8 -mt-[267px] bg-white relative z-10">
                                <div className="flex gap-3">
                                    <img src={odamcha} alt="" />
                                    <p className="text-[18px]">By Rachi Card</p>
                                </div>

                                <h3 className="w-200 text-[25px] font-bold">Our Favourite Summertime Tommeto</h3>
                                <p className="text-[18px]"> Simply dummy text of the printing and typesetting industry. Lorem Ipsum</p>
                                <div className='mt-4 flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#efd372] '>
                                    <button className="text-[20px]  text-[#274c5b] font-bold hover:cursor-pointer  ">More News</button>
                                    <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

                           {/* 10-qator */}

            <section className="container w-[1400px] pb-[117px]">
                <div>
                    <img src={subscribe} alt="" />
                </div>
            </section>

        </div>
    )
}