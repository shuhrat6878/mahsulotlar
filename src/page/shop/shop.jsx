import { PagesBgr } from "../../assets/pagesBgr"
import pages from "../../assets/shop/shop1.png"
import { Products } from "../../components/products"
import subscribe from "../../assets/image/subscribe.png"

export const Shop = () => {
  return (
    <shop>
      <PagesBgr bg={pages} title="Shop" />
      <section className="container mt-[90px]">
        <Products />
      </section>
      <section className="container w-[1400px] pb-[117px] mt-35 mb-30">
        <div>
          <img src={subscribe} alt="" />
        </div>
      </section>

    </shop>
  )
}