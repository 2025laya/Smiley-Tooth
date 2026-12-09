import logo from "./image/logo.png";
import blue from "./image/blue6.png";
import { useState } from "react";
import Swal from 'sweetalert2';
export default function Sign({setpage}) {
  const [form, setform] = useState({
    fullName:"",
    email: "",
    password: "",
      role: "",
       phone: "",
         experienceYears: "",
           education: "",
           EducationPlace:"",
             workplace: "",
             conferences: "",
             certificates:"",
             bio: "",
             profileImage: "",


  });
  const [btnnext,setbtnext]=useState("Sign up");
  function changebuttun(e){
    if(e.target.value==="doctor"){
      setbtnext("Next");}
      else{
        setbtnext("Sign Up");
    }
  }
    function gotosignin(){
    setpage("signin");
   }
  function back(){
    setstep(1);
    if(form.role==="doctor")
      setbtnext("Next");
  }
const [step,setstep]=useState(1);
   
  function phonechange(event){
    setform({...form ,phone:event.target.value })
  }
  function experienceYearschange(event){
    setform({...form ,experienceYears:event.target.value })
  }
  function educationchange(event){
    setform({...form ,education:event.target.value })
  }
   function workplacechange(event){
    setform({...form ,workplace:event.target.value })
  }
  function conferenceschange(event){
    setform({...form ,conferences:event.target.value.split(",") })
  }
  function biochange(event){
    setform({...form ,bio:event.target.value })
  }
   function profileImagechange(event){
    setform({...form ,profileImage:event.target.value })
  }

  function certificateschange(event){
    setform({...form ,certificates:event.target.value.split(",") })
  }
    function EducationPlace(event){
    setform({...form ,EducationPlace:event.target.value })
  }
 function rolechange(event){
  const roleperson=event.target.value
    setform({...form ,role:event.target.value });
    if(roleperson==="doctor"){
      setbtnext("Next");}
      else{
        setbtnext("Sign Up");

    }
  }

 
  function emailchange(event) {
    setform({ ...form, email: event.target.value });
  }
  function passwordchange(event) {
    setform({ ...form, password: event.target.value });
  }
  function namechange(event){
    setform({...form,fullName:event.target.value});
  }
 
 
  async function submit(event) {
    event.preventDefault();
    if(form.password.length<6){
      Swal.fire({
        title:"كلمة المرور قصيرة",
        text:"يجب ان تتكون من 6 محارف على الأقل",
        icon:"warning",
        confirmButtonText:"حسنا",
        confirmButtonColor:"#3b82f6",
        timer:1000
      });
      return;
    }
    if(btnnext==="Next"){
      setstep(2);
    setbtnext("sign up");
    return;}
    console.log(form.fullName,form.email, form.password,form.phone);
    const data={fullName:form.fullName,email:form.email,password:form.password,role:form.role};
    if(form.role==="doctor"){
      data.experienceYears=form.experienceYears;
    data.phone=form.phone;
     data.EducationPlace=form.EducationPlace;
      data.education=form.education;
       data.conferences=Array.isArray(form.conferences)?form.conferences:[];
        data.workplace=form.workplace;
         data.certificates=Array.isArray(form.certificates)?form.certificates:[];
          data.bio=form.bio;
          data.profileImage=form.profileImage;
          data.role=form.role;

    };
    console.log("register data", data);
  
  try{
    const response = await fetch("http://localhost:5000/api/auth/register",{
      method: 'POST', 
                headers: {
                    'Content-Type': 'application/json', 
                },
                body: JSON.stringify(data),
    });
    const result= await response.json();
    if(!response.ok){
      Swal.fire({
                 title: "Error",        
                 text: result.msg || result.message || result.error || JSON.stringify(result),
                 icon: 'error',        
                 confirmButtonText:'Ok',
                 confirmButtonColor: '#d33', 
                 timer: 3000  
                }) 
                return; 
    }
    console.log("success",result);
         Swal.fire({  
                 title: "Success!",        
                 text:   "The operation was completed successfully",   
                 icon: 'success',        
                 confirmButtonText:'Ok',
                 confirmButtonColor: '#3085d6', 
                 timer: 1000  
                }) 
              //   .then(()=>{
              //  props.setpage('home');})
  }
  catch(error){
console.error("error",error)
  }}
  return (
    <div
      style={{
        display: "flex",
        height: "100vh",

        background: " linear-gradient(to right, #f8fafc, #4692f6)",
          // background: " linear-gradient(135deg, #FFFFFF 0%, #ffffff 55%, #4692f6 100%)",

        
      }}
    >
        <img src={blue} alt="blue" style={{ width: "50%" }} />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          // gap: "%",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            marginBottom: "20px",
            marginLeft: "60px",
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            alignItems: "center",
          }}
        >
          <img src={logo} alt="logo" style={{ width: "7%" }} />
          <h2 style={{ fontSize: "50px" }}>Smiley Tooth</h2>
        </div>

        <h2 style={{ marginLeft: "60px" }}>Sign Up</h2>
           <h4 style={{ marginLeft: "60px" }}>Glad to have you here!</h4>
          {step===1?(
        
        <form  onSubmit={submit} style={{ display:step===1 ? "flex" :"none", flexDirection: "column",gap:"5%"}}>
            <div style={{ display: "flex", alignItems: "center", gap: "2%" }}>
            
           <i className="fa-regular fa-user"></i>

            <input
              name="fullName"
              type="text"
              value={form.fullName}
              placeholder="name"
              onChange={namechange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "2%" }}>
            
            <i className="fa-regular fa-envelope"></i>

            <input
              name="email"
              type="email"
              value={form.email}
              placeholder="Email"
              onChange={emailchange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "2%" }}>
            <i className="fa-solid fa-lock"></i>

            <input
              name="password"
              type="password"
              value={form.password}
              onChange={passwordchange}
              placeholder="password"
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                fontSize: "20px",
              }}
              minLength={6}
              required
            />
          

          </div>
         
           <div style={{display:"flex" ,gap:"3%",fontSize:"20px",justifyContent:"center"}}>
          <input id="doctor" type="radio" name="role" value="doctor"  checked={form.role==="doctor"} onChange={rolechange}  required/>
          <label  htmlFor="doctor">doctor</label>

          <input id="patient" type="radio" name="role" value="patient" checked={form.role==="patient"} onChange={rolechange} required/>
          <label  htmlFor="patient">patient</label>
          </div>
          <button type="submit" 
            style={{
              marginLeft: "55px",
              width: "250px",
               background: "linear-gradient(90deg, #3B82F6 0%, #4DA3F8 50%, #60B5FA 100%)",
              border: "none",
              boxShadow: "gray 3px -2px 8px 0px",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "20px",
            }}
          >
           {btnnext}
          </button>
          <button type="button" style={{border:"none" ,backgroundColor:"transparent",width:"60%"}} onClick={gotosignin}> Sign In</button>
        </form>):(
        <div style={{marginLeft:"35%"}}>
        <form  onSubmit={submit} style={{display:"flex",flexDirection:"column"}}>
          
               <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
           <i className="fa-solid fa-phone"></i>

            <input
              name="phone"
              type="number"
              value={form.phone}
              onChange={phonechange}
              placeholder="phone"
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                fontSize: "20px",
              }}
              required
            />
          </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
           <i className="fa-solid fa-briefcase"></i>

             <input
              name="experienceYears"
              type="number"
              min="1"
              max="10"
              value={form.experienceYears}
              placeholder="experience Years"
              onChange={experienceYearschange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-building-columns"></i>
                 <input
              name="EducationPlace"
              type="text"
              value={form.EducationPlace} 
              placeholder="Education Place"
              onChange={EducationPlace}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-house-medical"></i>
                 <input
              name="workplace"
              type="text"
              value={form.workplace}
              placeholder="work place"
              onChange={workplacechange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-users"></i>
                 <input
              name="conferences"
              type="text"
              value={form.conferences}
              placeholder="conferences"
              onChange={conferenceschange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-award"></i>
             <input
              name="certificates"
              type="text"
              value={form.certificates}
              placeholder="conferences"
              onChange={certificateschange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-file-lines"></i>
             <input
              name="bio"
              type="text"
              value={form.bio}
              placeholder="bio"
              onChange={biochange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-circle-user"></i>
             <input
              name="profileImage"
              type="url"
              value={form.profileImage}
              placeholder="profile Image"
              onChange={profileImagechange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required
            />
          </div>
       
        <div style={{display:"flex", gap:"5%",marginRight:"45%"}}>
          <button type="button" onClick={back}
            style={{
              marginLeft: "55px",
              width: "230px",
               background: "linear-gradient(90deg, #3B82F6 0%, #4DA3F8 50%, #60B5FA 100%)",
              border: "none",
              boxShadow: "gray 3px -2px 8px 0px",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "20px",
            }}
          >
          back
          </button>
              <button type="submit"
            style={{
              marginLeft: "55px",
              width: "230px",
               background: "linear-gradient(90deg, #3B82F6 0%, #4DA3F8 50%, #60B5FA 100%)",
              border: "none",
              boxShadow: "gray 3px -2px 8px 0px",
              color: "#ffffff",
              padding: "8px",
              borderRadius: "30px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "20px",
            }}
          >
           {btnnext}
          </button>
          </div>
           </form>
          </div>)}
      </div>
    
    </div>
  );
}
