import organik from "../../../assets/image/organik.png";

export const Organik = () => {
    return (
        <section className="flex">

            <img className="h-233  w-[952px]" src={organik} alt="" />

            <div className="w-[789px] h-[723px] pt-[78px] pl-22 pb-19 mt-25 mb-27 rounded-3xl  -ml-22 bg-white">
                <p className="font-family-third text-[36px] text-[#68a47f] mb-2">Eco Friendly</p>
                <h2 className=" text-[50px] w-[600px] font-bold text-[#274c5b] mb-5">
                    Econis is a Friendly
                    Organic Store
                </h2>
                <h3 className="color-box text-[25px] font-bold mb-2 text-(--color-box)">Start with Our Company First</h3>
                <p className="w-[690px] text-[18px] mb-9">Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>
                <h3 className="color-box text-[25px] font-bold mb-2 text-(--color-box)">Learn How to Grow Yourself</h3>
                <p className="w-[690px] text-[18px] mb-9">Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>
                <h3 className="color-box text-[25px] font-bold mb-2 text-(--color-box)">Farming Strategies of Today</h3>
                <p className="w-[690px] text-[18px] mb-9">Sed ut perspiciatis unde omnis iste natus error sit voluptat accusantium doloremque laudantium. Sed ut perspiciatis.
                </p>

            </div>
        </section>
    )
}