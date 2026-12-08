
import './Login.css';
import { useState } from "react";
// import Swal from 'sweetalert2';
// import { useTranslation } from "react-i18next";
// import i18n from "./i18n";

export default function Sign(props , state){
    
// const { t } = useTranslation();
// const font = i18n.language === "ar" ? 
//   "elmesriRegular, sans-serif" :
//    i18n.language==="zh" || i18n.language==="ja" ? "zheng":
//     i18n.language==="ko"?"Dongle" :
//      "playpen, sans-serif";
const [form,setform]=useState({
  [props.field1]:"",
  [props.field2]:"",
  [props.field3]:"",
  [props.field4]:""
});
// const storedUser = localStorage.getItem("user");
// const user = storedUser ? JSON.parse(storedUser) : null;
function emailChange(event){
setform({...form,[props.field1]:event.target.value});
}
function passwordChange(event){
setform({...form,[props.field2]:event.target.value});
}
function firstNameChange(event){
    setform({...form,[props.field3]:event.target.value})
}
function lastNameChange(event){
    setform({...form,[props.field4]:event.target.value})
}
async function submit(event){
event.preventDefault();
console.log(form[props.field1], form[props.field2]);

const data={  [props.field1]: form[props.field1],
              [props.field2]: form[props.field2],};
              if(props.namebutton==='Sign up'){
                data.name=form[props.field3];
                data.lastName=form[props.field4];
                console.log("REGISTER DATA:",data);
            }

const end= props.namebutton==='Sign up'? '/api/register' : '/api/login';
       
        try {
            
            const response = await fetch(`http://localhost:5000/api/auth`, { 
                method: 'POST', 
                headers: {
                    'Content-Type': 'application/json', 
                },
                body: JSON.stringify(data),
            });

            const result = await response.json();

               if (!response.ok) {
                // Swal.fire({
                //  title: "Incorrect password or email",        
                //  text: result.msg,   
                //  icon: 'error',        
                //  confirmButtonText:'Ok',
                //  confirmButtonColor: '#d33', 
                //  timer: 3000  
                // }) 
                return;
            }
           
   if(result.token){
    localStorage.setItem("token",result.token);
   }
   if(result.user){
    localStorage.setItem("user",JSON.stringify(result.user));
   }
   console.log("SUCCESS:",result);
   console.log("TOKEN SAVED:",result.token);
              //   Swal.fire({
              //    title: "Success!",        
              //    text:   "The operation was completed successfully",   
              //    icon: 'success',        
              //    confirmButtonText:'Ok',
              //    confirmButtonColor: '#3085d6', 
              //    timer: 1000  
              //   }) 
              //   .then(()=>{
              //  props.setpage('home');})
            

            console.log("SUCCESS:", result);
            console.log("TOKEN FROM LOGIN:",result.token);
            console.log("USER FROM LOGIN:",result.user);
        } catch (error) {
            console.error("ERROR:", error);
        }
    }


    return(
        <div className="login" style={{backgroundColor:props.state ? "#1D1845" : "#eaddf9"}}>
            <div className='login-card'>
            
             {props.children}
             
                {/* <img src={user3333} alt="textfield"  style={{width:"60%" ,marginBottom:"20px"}}/>  */}
                {/* <img
  src={
    user?.avatar !== null && user?.avatar !== undefined
      ? avatars[user.avatar]
      : user3333
  }
  alt="profile"
  width="60%"
  style={{ marginBottom: "20px" , borderRadius:"50%"}}
/> */}

               <form onSubmit={submit} >
                  
                  {props.namebutton==="Sign up" && ( <div className='forminput'> 
                    <input value={form[props.field3]} type="text"  name={props.field3} placeholder={` ${props.field3}`} onChange={firstNameChange} required /> 
                    <input value={form[props.field4]}  type="text"  name={props.field4} placeholder={` ${props.field4}`} onChange={lastNameChange} required /> 
                    </div>)}
                 
                 <div className='forminput'>
                   <input  value={form[props.field1]} type="email"   name={props.field1} placeholder={` ${props.field1}`} onChange={emailChange} required/>
                 </div>

                 <div className='forminput'>
                   <input value={form[props.field2]}   type="password" name={props.field2} placeholder={` ${props.field2}`} onChange={passwordChange} required/>
                  </div>
               <div style={{display:"flex" , justifyContent:"center" , alignItems:"center" , gap:"5%"}}>
                  <button type="submit" className="login-button" >
                    {props.namebutton}
                  </button>
                 <button
  type="button"
  className="login-button1"
  
  onClick={() => {
    props.setProfileReturnPage(
      props.namebutton === "Sign up" ? "signup" : "signin"
    );
    props.setpage("profile");
  }}
>
  "selectYourProfile"
</button>
               </div>
               </form>
                
            
             </div>
       </div>
    );

}




