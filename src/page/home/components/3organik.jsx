import org1 from "../../../assets/image/org1.png";
import org2 from "../../../assets/image/org2.png";
import org3 from "../../../assets/image/org3.png";

export const Organik_3 = () => {
    return (
        <section className="bg-[#f1f8f4]">
            <div className="flex gap-10 justify-between py-[187px] ">
                <img className="w-153 h-145" src={org1} alt="" />
                <img className="w-153 h-145" src={org2} alt="" />
                <img className="w-153 h-145" src={org3} alt="" />
            </div>
        </section>
    )
}