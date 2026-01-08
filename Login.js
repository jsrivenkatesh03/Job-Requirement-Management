function Login(){
    // let  alert=prompt("Enter the Role: Admin / User");
    // const email="sv.srivenkatesh@gmail.com";


    // const password="sri1234";
    const email=document.getElementById("Admin").value.trim();
    const password=document.getElementById("Password").value.trim();
    const role=document.getElementById("role").value;
    

 if(!role){
    alert("please select the role");
    return;
 } 
 if(role==="Admin"){
      const adminEmail = "sv.srivenkatesh@gmail.com";
        const adminPassword = "sri1234";
    if(email===adminEmail && password===adminPassword){
        alert("Login Successful");
        window.location.href="Admin.html";
    }
    else {
        alert("Login Failed");
       return; // window.location.href="Login.html";
       
    }
}
 
 else if(role==="User"){
    
      const adminEmail = "sv.srivenkatesh@gmail.com";
        const adminPassword = "sri1234";

        // Prevent User from using Admin credentials
        if (email === adminEmail || password === adminPassword) {
            alert("Admin credentials cannot be used for User login");//alert only for notify
            return;
        }
    if(!password){
        alert("plese enter the password for user Login");
        return;
    }
    if(password.length<6){
        alert("password must be at least 6 characters long for User Login");
        return;
    }
    alert("Login Successful");
    window.location.href="User.html";
 }
}