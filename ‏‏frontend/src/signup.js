import logo from "./image/logo.png";
import blue from "./image/blue6.png";
import { useState } from "react";
import Swal from 'sweetalert2';
export default function Sign({setpage}) {
  const [form, setform] = useState({
    fullname:"",
    email: "",
    password: "",
      role: "",
       phone: "",
         experienceYears: "",
           education: "",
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

 
  function emailchange(event) {
    setform({ ...form, email: event.target.value });
  }
  function passwordchange(event) {
    setform({ ...form, password: event.target.value });
  }
  function namechange(event){
    setform({...form,fullname:event.target.value});
  }
 
 
  async function submit(event) {
    event.preventDefault();
    if(btnnext==="Next")
      setstep(2);
    setbtnext("sign up");
    console.log(form.fullname,form.email, form.password,form.phon);
    const data={fullname:form.fullname,email:form.email,password:form.password,phon:form.phon};
    console.log("register data", data);
  
  try{
    const response = await fetch("http://localhost:5000/api/auth/register",{
      method:'POST',
      headers:{
        'content-Type':"application/json"
      },
      body:JSON.stringify(data)
    });
    const result= await response.json();
    if(!response.ok){
      Swal.fire({
                 title: "Incorrect password or email",        
                 text: result.msg,   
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
            marginbottom: "20px:",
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
           <h4 style={{ marginLeft: "60px",paddingbottom:"100%" }}>Glad to have you here!</h4>
        
        <form  onSubmit={submit} style={{ display:step===1 ? "flex" :"none", flexDirection: "column",gap:"5%"}}>
            <div style={{ display: "flex", alignItems: "center", gap: "2%" }}>
            
            <i class="fa-regular fa-envelope"></i>

            <input
              name="fullname"
              type="text"
              value={form.fullname}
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
            
            <i class="fa-regular fa-envelope"></i>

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
            <i class="fa-solid fa-lock"></i>

            <input
              name="password"
              type="text"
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
              required
            />
          </div>
         
           <div style={{display:"flex" ,gap:"3%",fontSize:"20px",justifyContent:"center"}}>
          <input type="radio" name="role" value="doctor" onClick={changebuttun}  required/>
          <lable htmlFor="doctor">doctor</lable>

          <input type="radio" name="role" value="patient" onClick={changebuttun} required/>
          <lable htmlFor="patient">patient</lable>
          </div>
          <button type="submit" onClick={submit}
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
          <button style={{border:"none" ,backgroundColor:"transparent",width:"60%"}} onClick={gotosignin}> Sing In</button>
        </form>
        <div style={{display:step===1 ? "none" :"block",marginLeft:"35%"}}>
        <form style={{display:"flex",flexDirection:"column"}}>
          
               <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
           <i className="fa-solid fa-phone"></i>

            <input
              name="phon"
              type="number"
              value={form.phon}
              onChange={phonechange}
              placeholder="phon"
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                fontSize: "20px",
              }}
              required={step===2}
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
              required={step===2}
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-building-columns"></i>
                 <input
              name="EducationPlace"
              type="text"
              value={form.EducationPlace}
              placeholder="Education Place"
              onChange={educationchange}
              style={{
                width: "300px",
                height: "50px",
                border: "none",
                borderBottom: "3px solid #4b6a95",
                backgroundColor: " linear-gradient(to right, #f8fafc, #17191c)",
                fontSize: "20px",
              }}
              required={step===2}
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
              required={step===2}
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
              required={step===2}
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
              required={step===2}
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
              required={step===2}
            />
            </div>
             <div style={{ display: "flex", alignItems: "center", gap: "2%",marginBottom:"2%"}}>
            <i className="fa-solid fa-circle-user"></i>
             <input
              name="profileImage"
              type="text"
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
              required={step===2}
            />
          </div>
        </form>
        <div style={{display:"flex", gap:"5%",marginRight:"45%"}}>
          <button type="submit" onClick={back}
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
              <button type="submit" onClick={submit}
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
          </div>
      </div>
    
    </div>
  );
}
