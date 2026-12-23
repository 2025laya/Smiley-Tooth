import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import date from "./image/Date.png"
export default function Sec1(){
    return(
        <div className="bg-primary">
          <center style={{padding:"8%",display:"flex",flexDirection:"column",gap:"40px"}}>
            <h1>
                One Appointment, Handled End To End
            </h1>
            <h3 style={{paddingLeft:"10%" , paddingRight:"10%"}}>
                Set it up once. From then on every visit follows the same path, and nobody at the front desk has to remember to send anything.
            </h3>
            <div style={{display:"flex",gap:"10%"}}>
                <div style={{display:"flex",flexDirection:"column",gap:"10px",alignItems:"center"}}>
                    <img src={date} alt="date" style={{width:"30%"}}/>
                    <div>Booked</div>
                    <div>Schedule your dental appointment in just a few clicks. Choose your preferred doctor, date and time, select the dental service you need, and receive confirmation once your appointment is approved.</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"10px",alignItems:"center"}}>
                    <img src={date} alt="date" style={{width:"30%"}}/>
                    <div>Booked</div>
                    <div>Schedule your dental appointment in just a few clicks. Choose your preferred doctor, date and time, select the dental service you need, and receive confirmation once your appointment is approved.</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"10px",alignItems:"center"}}>
                    <img src={date} alt="date" style={{width:"30%"}}/>
                    <div>Booked</div>
                    <div>Schedule your dental appointment in just a few clicks. Choose your preferred doctor, date and time, select the dental service you need, and receive confirmation once your appointment is approved.</div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"10px",alignItems:"center"}}>
                    <img src={date} alt="date" style={{width:"30%"}}/>
                    <div>Booked</div>
                    <div>Schedule your dental appointment in just a few clicks. Choose your preferred doctor, date and time, select the dental service you need, and receive confirmation once your appointment is approved.</div>
                </div>
            </div>
          </center>
        </div>
    );
}