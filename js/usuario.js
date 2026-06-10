var Nombre_Completo = document.getElementById("Nombre_Completo");
var Telefono = document.getElementById("Telefono");
var Direccion = document.getElementById("Direccion");
var Correo = document.getElementById("Correo");
var Contraseña = document.getElementById("Contraseña");
var Fecha_Nacimiento = document.getElementById("Fecha_Nacimiento");
var Documento_Identidad = document.getElementById("Documento_Identidad");
var Estado_Civil = document.getElementById("Estado_Civil");
var Profesion = document.getElementById("Profesion");
var Rol = document.getElementById("Rol")

function ValidarDatos (Nombre_Completo){
if(Nombre_Completo == '' &&Telefono == '' &&Direccion == '' &&Correo == '' &&Contraseña == '' &&Fecha_Nacimiento == '' &&Documento_Identidad == '' &&Estado_Civil == '' &&Profesion == '' &&Rol ==''){
    console.log("los campos estan vacios")
    }
    else{
        if(Nombre_Completo != /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }
        if(Telefono.lenght() > 10){
            console.long("los datos son incorrectos")

        }
        if (Correo != /(@)/){
            console.log("los datos son incorrectos")
        }
        if(Documento_Identidad == /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }
         if(Contraseña.lenght() < 8){
            console.log('los datos son incorrectos')
        }
    }
}