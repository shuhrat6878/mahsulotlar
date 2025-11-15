import { Instagram } from "../assets/footer/instagram";
import { Facebbok } from "../assets/footer/facebbok";
import logo from "../assets/logo.svg";
import { Twitr } from "../assets/footer/twitr";
import { Pinters } from "../assets/footer/pinters";


export const Footer = () => {
    return (

        <footer >
            
            <div className="py-5 flex justify-center gap-11">
                <div className="text-right">
                    <h2 className="text-[30px] font-bold mb-8">Contact Us</h2>
                    <h3 className="text-[18px] font-semibold mb-2">Email</h3>
                    <p className="text-[18px] mb-8">needhelp@Organia.com</p>
                    <h3 className="text-[18px] font-semibold mt-2">Phone</h3>
                    <p className="text-[18px] mb-8">666 888 888</p>
                    <h3 className="text-[18px] font-semibold mt-2">Address</h3>
                    <p className="text-[18px]">88 road, borklyn street, USA</p>
                </div>
                <div className="border border-[#d4d4d4]"></div>

                
                <div className="flex flex-col items-center text-center max-w-[400px]">
                    <img className="mx-auto mb-6" src={logo} alt="Logo" />
                    <p className="text-[18px] leading-[165%] mb-12">
                        Simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum simply dummy text of the printing
                    </p>
                    <div className="flex justify-center gap-4">
                        <div className="p-5 rounded-full bg-[#eff6f1]"><Instagram /></div>
                        <div className="p-5 rounded-full bg-[#eff6f1]"><Facebbok /></div>
                        <div className="p-5 rounded-full bg-[#eff6f1]"><Twitr /></div>
                        <div className="p-5 rounded-full bg-[#eff6f1]"><Pinters /></div>
                    </div>
                </div>
                <div className="border border-[#d4d4d4]"></div>

                
                <div>
                    <h2 className="text-[30px] font-bold mb-8">Utility Pages</h2>
                    <p className="text-[18px] mb-7">Style Guide</p>
                    <p className="text-[18px] mb-7">404 Not Found</p>
                    <p className="text-[18px] mb-7">Password Protected</p>
                    <p className="text-[18px] mb-7">Licences</p>
                    <p className="text-[18px] ">Changelog</p>
                </div>

            </div>
            <div className="border-t-2 border-[#d4d4d4] flex items-center justify-center p-4 text-[18px] mt-25">
                <p>Copyright © Organick | Designed by VictorFlow Templates - Powered by Webflow</p>

            </div>
        </footer>


    )
}