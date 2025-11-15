import { Lupa } from "./lupa"

export const Seach = () => {
  return (
    <div className="flex justify-between items-center rounded-full bg-gray-100 p-[5px] text-white w-[376px]">
      <input className=" rounded-l-full  grow  text-black p-[18px] " type="text" placeholder=" Search..." />
      <div className="border bg-[#7eb693] rounded-full p-[18px] "><Lupa/></div>
    </div>
  )
}