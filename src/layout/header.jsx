import { Link } from "react-router-dom"
import logo from "../assets/logo.svg"
import { Seach } from "../assets/seach"
import { Savatcha } from "../assets/savatcha"
import { Strelka } from "../components/strelka"

export const Header = () => {
    return (
        <div className="container my-[69px]">
            <header className="flex items-center justify-between ">
                <div>
                    <img src={logo} alt="loga" />
                </div>

                <div className="flex gap-10 text-[#274c5b] text-[20px] font-bold ">
                    <Link to={"/"}>Home</Link>
                    <Link to={"/about"}>About</Link>
                    <div className="flex items-center gap-1"><Link > Pages </Link> <Strelka /></div>
                    <Link to={"/shop"}>Shop</Link>
                    <Link >Projects</Link>
                    <Link >News</Link>
                </div>
                <div className="flex gap-[18px]">
                    <Seach />

                    <div className="flex border items-center rounded-full p-[5px] w-[159px] gap-3">
                        <div className="p-[17px] border bg-[#274c5b] rounded-full"><Savatcha /></div>
                        <p className="text-[#274c5b] text-[18px] font-bold"> Cart (0)</p>
                    </div>
                </div>
            </header>
        </div>
    )
}