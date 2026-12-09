import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Den1 from './image/Den1 (1).png';
import Den2 from './image/Den2.png';
import Den3 from './image/Den3.png';
import Den4 from './image/Den4.png';
import Den5 from './image/Den5.png';
import Den6 from './image/Den6.png';
import Den7 from './image/Den7.png';
import Den8 from './image/Den8.png';
import Den9 from './image/Den9.png';
import Den10 from './image/Den10.png';
import Den11 from './image/Den11.png';
import Den12 from './image/Den12.png';
import Den13 from './image/Den13.png';
export default function dentists() {
const dentists = [
  {
    image: Den1,
    name: "Ahmad Hasan",
    specialty: "Orthodontist",
    description: "Specializes in correcting teeth alignment and bite problems."
  },
  {
    image: Den2,
    name: "Nael Abd-Alhameed",
    specialty: "Endodontist",
    description: "Specializes in root canal treatments and dental pulp diseases."
  },
  {
    image: Den3,
    name: "Sobhi Najjar",
    specialty: "Oral Surgeon",
    description: "Performs surgical procedures involving the teeth, jaw, and mouth."
  },
  {
    image: Den4,
    name: "Habib Wael",
    specialty: "Pediatric Dentist",
    description: "Provides dental care and preventive treatments for children."
  },
  {
    image: Den5,
    name: "Sam Jean",
    specialty: "Prosthodontist",
    description: "Specializes in crowns, bridges, dentures, and dental restorations."
  },
  {
    image: Den6,
    name: "Mahdi Eleas",
    specialty: "Periodontist",
    description: "Treats gum diseases and supports overall gum health."
  },
  {
    image: Den7,
    name: "Mohammad Mohammad",
    specialty: "General Dentist",
    description: "Provides routine dental checkups, fillings, and preventive care."
  },
  {
    image: Den8,
    name: "Mohammad Esmael",
    specialty: "Cosmetic Dentist",
    description: "Focuses on improving smiles through whitening and aesthetic treatments."
  },
  {
    image: Den9,
    name: "Majd Tayfour",
    specialty: "Implant Dentist",
    description: "Specializes in replacing missing teeth with dental implants."
  },
  {
    image: Den10,
    name: "Hamdi Abd-Alghany",
    specialty: "Orthodontist",
    description: "Helps patients achieve properly aligned teeth and balanced bites."
  },
  {
    image: Den11,
    name: "Sawsan Sbahe",
    specialty: "Pediatric Dentist",
    description: "Focuses on children's oral health and early dental prevention."
  },
  {
    image: Den12,
    name: "Sona Majdi",
    specialty: "Restorative Dentist",
    description: "Restores damaged teeth using fillings, crowns, and other treatments."
  },
  {
    image: Den13,
    name: "Mona Habib",
    specialty: "Oral Medicine Specialist",
    description: "Diagnoses and manages diseases affecting the oral cavity."
  }
];
  return (
    <div className="bg-inverse pt-12 pb-12" style={{display:"flex" ,alignItems:"center", flexDirection:"column"}}>
      <button type="button" className="btn-solid theme-primary w-10 m-5">
        Meet Our Dentists
      </button>
      <h1 style={{color:"black"}}>Expert Dental Care</h1>
      <h3 className="fg-primary m-2">Delivered with a personal touch</h3>
      <h5 className="fg-secondary m-3" style={{textAlign:"center"}}>Our skilled and compassionate dentists are dedicated to providing <br/> the highest quality care for you and your family .</h5>
<div id="carouselMultiple" className="carousel slide bg-inverse" data-bs-ends="stop" style={{"--bs-carousel-items": 3,
 "--bs-carousel-items-gap": '1rem'}}>
  <div className="d-flex justify-content-between align-items-center">
    <h5 className="mb-0">Three at a time</h5>
    <div>
      <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselMultiple" data-bs-slide="prev" style={{"--bs-carousel-control-icon-width": '1rem'}}>
        <span className="carousel-icon-prev" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="btn-icon btn-sm" type="button" data-bs-target="#carouselMultiple" data-bs-slide="next" 
      style={{"--bs-carousel-control-icon-width": '1rem'}}>
        <span className="carousel-icon-next" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  </div>
  <div className="carousel-inner">
      {dentists.slice(0, 8).map((doctor) => (
    <section className="card carousel-item p-5 bg-subtle-secondary" style={{display:"flex",justifyContent:"center",alignItems:"center",maxWidth:"300px",maxHeight:"500px"}}>
      <img src={doctor.image} className="d-block w-100 rounded-5" alt={doctor.name} style={{maxWidth:"200px",maxHeight:"200px"}}/>
      <div className="card-body" style={{display:"flex",justifyContent:"center",alignItems:"center" , flexDirection:"column"}}>
        <h4 className="card-title">{doctor.name}</h4>
        <h5 className="fg-primary">{doctor.specialty}</h5>
        <p className="card-text" style={{textAlign:"center"}}>{doctor.description}</p>
        <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
             <a href="#" className="btn-solid theme-primary" >more details</a>
        </div>
    
      </div>
    </section>
  ))}
  </div>
</div>
    </div>
  );
}
