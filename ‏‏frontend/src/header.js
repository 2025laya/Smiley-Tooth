import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import child from "./image/child.png";
import logo from "./image/logo.png";
import "./header.css";

// import "@fontsource/agbalumo";
export default function header({setpage}) {
  function gotosignin(){
    setpage("signin");
  }
  return (
    <div
      className=" text-center"
      style={{
        paddingBottom: "1%",
            background: " linear-gradient(135deg, #FFFFFF 0%, #92afd5 55%, #E3F0FF 100%)",
        fontFamily: "Agbalumo",
        fontSize: "25px",
      }}
    >
      <div
        className="d-flex justify-content-between  px-12 align-items-center font1"
        style={{ background: "transparent", marginRight: "7%" }}
      >
        <div
          style={{ display: "flex", alignItems: "center", marginLeft: "7%" }}
        >
          <span className="fa-stack" style={{ fontSize: "20px" }}>
            <i
              className="fa-solid fa-shield fa-stack-2x"
              style={{ color: "black" }}
            ></i>
            <i
              className="fa-solid fa-tooth fa-stack-1x"
              style={{ color: "#ffffff" }}
            ></i>
          </span>
          {/* <img src={logo} alt='logo' style={{width:"5%",height:"20%"}}/> */}
          <div style={{ paddingTop: "10px", marginLeft: "15px" }}>
            <h4 style={{ fontSize: "35px" }}>
              Bright<span style={{ color: "#3b82f6" }}>Smile</span>
            </h4>
            <p style={{ fontSize: "13px" }}>DENTAL CARE</p>
          </div>
        </div>

        <div data-bs-toggle="nav-overflow">
          <ul
            className="nav nav-underline gap-8"
            style={{
              "--bs-nav-link-color": "#334155", // لون الروابط العادية (كحلي هادئ)
              "--bs-nav-link-hover-color": "#3b82f6", // لون الرابط عند تمرير الماوس (أزرق طبي)
              "--bs-nav-underline-link-active-color": "#3b82f6",
            }}
          >
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="#">
                Home
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#" onClick={gotosignin}>
                sign In
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Pricing
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                FAQs
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                About
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div
        style={{
          display: "flex ",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <div>
          <h1
            className="font1 mb-0"
            style={{
              fontSize: "50px",
              animationName: "opcit",
              animationDuration: "5s",
            }}
          >
            Healthy Smile,<br></br>{" "}
            <span style={{ color: "#3b82f6" }}>Confident You.</span>
          </h1>
          <p className="font2 mb-0" style={{ color: "gray", fontSize: "18px" }}>
            We Provide gentle, high-quality dental care for<br></br> you and
            your family in a Comfortable<br></br> environment.
          </p>
        </div>
        <img
          src={child}
          alt="child"
          style={{ width: "18%", borderRadius: "50%" }}
        />
      </div>
     <div style={{display:"flex",justifyContent:"space-around",marginRight:"10%"}}>
      <div
        style={{
          
          marginTop: "-40px",
          marginLeft: "5%",
          padding: "25px",
          alignItems:"center",
          borderRadius: "40px",
          width: "50%",
          display: "flex",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          marginBottom: "50px",
        }}
      >
        <div>
          <i className="fa-solid fa-tooth" style={{ color: "#3b82f6" }}></i>
          <h4 className="font1 mb-0">General Dentistry</h4>
          <p className="font2 mb-0" style={{ fontSize: "14px", color: "gray" }}>
            Complete care for<br></br> a healthy smile
          </p>
        </div>
        <div>
          <i
            className="fa-solid fa-wand-magic-sparkles"
            style={{ color: "#3b82f6" }}
          ></i>

          <h4 className="font1 mb-0">Cosmeteic Dentistry</h4>
          <p className="font2 mb-0" style={{ fontSize: "14px", color: "gray" }}>
            Enhance your smile<br></br> with confidence
          </p>
        </div>
        <div>
          <i className="fa-solid fa-teeth" style={{ color: "#3b82f6" }}></i>

          <h4 className="font1 mb-0">Dental Implants</h4>
          <p className="font2 mb-0" style={{ fontSize: "14px", color: "gray" }}>
            Long-lasting solutions<br></br> for missing teeth
          </p>
        </div>
        <div>
          <i
            className="fa-solid fa-face-smile-beam"
            style={{ color: "#3b82f6" }}
          ></i>

          <h4 className="font1">Teeth Whitening</h4>
          <p className="font2" style={{ fontSize: "14px", color: "gray" }}>
            Brighter smile in just<br></br> ine visit
          </p>
        </div>
      </div>
      <div>
        <div style={{display: "flex", flexDirection: "column" }}>
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "30px",
              padding: "10px",
              display: "flex",
              gap: "5px",
              width:"60%",
              marginBottom:"25px"
            
            }}
          >
            <i
              className="fa-regular fa-circle-check"
              style={{ color: "#3b82f6" }}
            ></i>
            <div >
              <h4 className="font1">Latest Tech</h4>
              <p className="font2" style={{ fontSize: "14px", color: "gray" }}>
                Modern Equipment <br></br> & pain-free care.
              </p>
            </div>
          </div>
          <div
            style={{
              marginTop: "-40px",
              marginLeft: "5%",
              padding: "20px",
              borderRadius: "40px",
              display: "flex",
              justifyContent: "space-between",
              backgroundColor: "#3b82f6",
              marginBottom: "50px",
              animationName:"space",
              animationDuration:"6s",
              animationIterationCount:"infinite",
              gap:"7%"
           
            }}
          >
            <div>
              <i
                className="fa-regular fa-calendar-check"
                style={{ color: "#ffffff" }}
              ></i>

              <h4 className="font1 mb-0" style={{ color: "#ffffff",fontSize:"22px" }}>
                Easy Booking
              </h4>
              <p
                className="font2 mb-0"
                style={{ fontSize: "14px", color: "#ffffff" }}
              >
                Online Appointments
              </p>
            </div>
            <div>
              <i
                className="fa-solid fa-user-doctor"
                style={{ color: "#ffffff" }}
              ></i>

              <h4 className="font1 mb-0" style={{ color: "#ffffff" ,fontSize:"22px"}}>
                Expert Team
              </h4>
              <p
                className="font2 mb-0"
                style={{ fontSize: "14px", color: "#ffffff" ,}}
              >
                Certified Specialists
              </p>
            </div>
            <div>
              <i
                className="fa-solid fa-shield-halved"
                style={{ color: "#ffffff" }}
              ></i>

              <h4 className="font1 mb-0" style={{ color: "#ffffff" ,fontSize:"22px"}}>
                Modern
              </h4>
              <p
                className="font2 mb-0"
                style={{ fontSize: "14px", color: "#ffffff" }}
              >
                & safe Clinic
              </p>
            </div>
          </div>
        </div>
      </div>
       </div>
    </div>
  );
}
