
  var pregunta=prompt("Nombre?")

  var apellido=prompt("Apellido?")


  alert("Bienvenido " + pregunta + " " + apellido);

  audioc=document.getElementById("myAudi")

  function playAudi(){



  audioc.play()


}

  audiob=document.getElementById("myAudio")



  function playAudio(){



  audiob.play()


}


  Usuario=document.getElementById("peo")
   
  Contraseña=document.getElementById("peito")

  boton=document.getElementById("Send")



  function Send() {
  


  Usuario=document.getElementById("peo").value

  Contraseña=document.getElementById("peito").value

  if (Usuario == "odorless") {
  
  if (Contraseña == "Bacteria") {
  

  alert("You are now infected with the Super sigma virus.You will be quarantined before you cause an outbreak")


  }else{

  alert("Incorrect user and password,intruder detected")


}


  }else{

  alert("Incorrect user,launching airstrike")

}

}




