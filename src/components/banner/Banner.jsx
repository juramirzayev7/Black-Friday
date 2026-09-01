import { FaArrowRight } from "react-icons/fa6";
import komp1 from "../../assets/Image (7).svg";
import komp3 from "../../assets/image 4.svg";
import komp2 from "../../assets/image 5.svg";
import "./Banner.css";

const Banner = () => {
  return (
    <div className="banner">
      <div className="ban-wr">
        <div className="ban-left">
          <div className="ban-left-div">
            <p>THE BEST PLACE TO PLAY</p>
            <h2>Xbox Consoles</h2>
            <p className='nmadir-p'>
              Save up to 50% on select Xbox games. Get 3 months of PC Game Pass
              for ₹2 USD.
            </p>
            <button className="shop-btn1">
              SHOP NOW <FaArrowRight className="shop-icon" />
            </button>
          </div>
          <div className="ban-right-div">
            <img src={komp1} alt="" />
          </div>
        </div>
        <div className="ban-right">
          <div className="ban-right-up">
            {" "}
            <div className="ban-right-div">
              {" "}
              <p>Summer Sales</p>
              <h3>New Google Pixel 6 Pro</h3>
              <button className="shop-btn1">
                SHOP NOW <FaArrowRight className="shop-icon" />
              </button>
            </div>
            <div className="ban-right-div">
              <img src={komp2} alt="" />
            </div>
          </div>
          <div className="ban-right-down">
            <div className="ban-right-div">
              <img src={komp3} alt="" />
            </div>
            <div className="ban-right-div">
              <h3>Xiaomi FlipBuds Pro</h3>
              <p>₹299 USD</p>
              <button className="shop-btn1">
                SHOP NOW <FaArrowRight className="shop-icon" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
