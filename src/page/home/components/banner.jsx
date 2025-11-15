import { Strelka2 } from '../../../assets/icon/strelka2'
import banner from '../../../assets/image/Banner.jpg'


export const Banner = () => {
    return (
        <section
            className="w-full  bg-cover bg-center h-[898px]"
            style={{ backgroundImage: `url(${banner})` }}
        >
            <div className='py-[246px] pl-[162px]'>
                <p className="font-family-third text-[32px] text-[#68a47f] mb-2">100% Natural Food</p>
                <h2 className=" text-[72px] w-[522px] font-bold text-[#274c5b] mb-5">
                    Choose the best  healthier way of life
                </h2>

                <div className='flex items-center px-8 py-7 rounded-2xl gap-2.5 w-[220px] h-[79px] bg-[#efd372]'>
                    <button className="text-[20px]  text-[#274c5b] font-bold hover:cursor-pointer  ">Explore Now</button>
                    <div className='rounded-full border  bg-[#274c5b] p-1.5'><Strelka2 /></div>
                </div>
            </div>

        </section>
    )
}