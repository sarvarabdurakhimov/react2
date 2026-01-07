import surat from "./assets/Frame 18.png"
import pro from "./assets/Ellipse 2.png"
import ball from "./assets/Group 204.png"
import summa from "./assets/Group 201.png"
import rasmss from "./assets/Bitmap.png"
import rasms from "./assets/nmadr.jpg"
import rasm from "./assets/image (3).png"
import icon from "./assets/icon.png"
import yon from "./assets/amico.png"
import logo from "./assets/Group 190 (1).png"
import "./App.css"
const App = () => {
  return (
    <div>
      <header>
        <div className="container">
          <nav>
            <img src={logo} alt="" />
            <h1>Products</h1>
            <ul>
              <li>
                <a href="#">product</a>
              </li>
              <li>
                <a href="#">product</a>
              </li>
              <li>
                <a href="#">product</a>
              </li>
              <li>
                <a href="#">product</a>
              </li>
              <button>Sign in</button>
              <button>Sign up</button>
            </ul>
          </nav>
        </div>
      </header>
      <section>
        <div className="container">
          <div className="big">
            <div className="left">
              <h3>Work at the speed <br />
                of thought</h3>
              <p>Tools, tutorials, design and innovation experts, all in <br /> one place! The most intuitive way to imagine your <br /> next user experience.</p>
              <button>Get started</button>
            </div>
            <div className="right">
              <img src={yon} alt="" />
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <h2>Product  was Built Specifically <br />
            for You</h2>
          <div className="katta">
            <div className="kck">
              <img src={icon} alt="" />
              <span>First click tests</span>
              <p>While most people enjoy <br /> casino gambling,</p>
            </div>
            <div className="kck">
              <img src={icon} alt="" />
              <span>First click tests</span>
              <p>While most people enjoy <br /> casino gambling,</p>
            </div>
            <div className="kck">
              <img src={icon} alt="" />
              <span>First click tests</span>
              <p>While most people enjoy <br /> casino gambling,</p>
            </div>
            <div className="kck">
              <img src={icon} alt="" />
              <span>First click tests</span>
              <p>While most people enjoy <br /> casino gambling,</p>
            </div>
          </div>
          <button>SIGN UP NOW</button>
        </div>
      </section>
      <section>
        <div className="container ">
          <div className="nmadr">
            <h2>Contents Strategies</h2>
            <p >We focus on ergonomics and meeting you where you work. It's only a keystroke away. </p>
          </div>
          <div className="yonn">
            <div className="card">
              <img src={rasm} alt="" />
              <p>By <span>Wahid Ari</span> |  03 March 2019</p>
              <h4>Increasing Prosperity <br /> With Positive Thinking</h4>
            </div>
            <div className="card">
              <img src={rasms} alt="" />
              <p>By <span>Wahid Ari</span> |  03 March 2019</p>
              <h4>Increasing Prosperity <br /> With Positive Thinking</h4>
            </div>
            <div className="card">
              <img src={rasmss} alt="" />
              <p>By <span>Wahid Ari</span> |  03 March 2019</p>
              <h4>Increasing Prosperity <br /> With Positive Thinking</h4>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <h2>Price Table</h2>
          <div className="bg">
            <div className="yn">
              <h5>Free</h5>
              <p>Brief price description</p>
              <img src={summa} alt="" />
              <span>Only 2 Operators</span>
              <br />
              <span>Notifications</span>
              <br />
              <span>Landing Pages</span>
              <br />
              <button>Order Now</button>
            </div>
            <div className="yn">
              <h5>Free</h5>
              <p>Brief price description</p>
              <img src={summa} alt="" />
              <span>Only 2 Operators</span>
              <br />
              <span>Notifications</span>
              <br />
              <span>Landing Pages</span>
              <br />
              <button>Order Now</button>
            </div>
            <div className="yn">
              <h5>Free</h5>
              <p>Brief price description</p>
              <img src={summa} alt="" />
              <span>Only 2 Operators</span>
              <br />
              <span>Notifications</span>
              <br />
              <span>Landing Pages</span>
              <br />
              <button>Order Now</button>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <h2>What Clients Say</h2>
          <p>Problems trying to resolve the conflict between <br />
            the two major realms of Classical physics: Newtonian mechanics </p>
          <div className="chet">
            <div className="coner">
              <img src={ball} alt="" />
              <br /> <br /> 
              <span>Product helps you see how many <br />
                more days you need to work <br />
                reach your financial goal.</span>
                <div className="kckk">
                  <img src={pro} alt="" />
                  <span>Wahid Ari</span>
                </div>
            </div>
            <div className="coner">
              <img src={ball} alt="" />
              <br /> <br /> 
              <span>Product helps you see how many <br />
                more days you need to work <br />
                reach your financial goal.</span>
                <div className="kckk">
                  <img src={pro} alt="" />
                  <span>Wahid Ari</span>
                </div>
            </div>
            <div className="coner">
              <img src={ball} alt="" />
              <br /> <br /> 
              <span>Product helps you see how many <br />
                more days you need to work <br />
                reach your financial goal.</span>
                <div className="kckk">
                  <img src={pro} alt="" />
                  <span>Wahid Ari</span>
                </div>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div className="container">
          <div className="bigger">
            <div className="smaller">
              <h4>Join 100 Compannies who <br /> boost their business with <br /> Product</h4>
              <button>Get This</button>
            </div>
            <div className="smallest">
                <img src={surat} alt="" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App