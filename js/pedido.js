var Producto = document.getElementById("Producto");
var Direccion = document.getElementById("Direccion");
var Cantidad = document.getElementById("Cantidad");
var NombredeUsuario = document.getElementById("Nombre de Usuario");
var Metododepago = document.getElementById("Metodo de Pago");
var Telefono = document.getElementById("Telefono")
function ValidarDatos (NombredeUsuario) {
    if (Producto == '' && Direccion == '' &&Cantidad == '' &&NombredeUsuario == '' &&Telefono == ''){
        console.log("los campos estan vacios")
        
    }
    else {
         
        if (NombredeUsuario != /[a-zA-Z]/){
            console.log("los datos son incorrectos")

        }
        if(Telefono.lenght() > 10){
            console.log('los datos son incorrectos')

        }
        if (MetododePago != /[a-zA-Z]/){
            console.log("los datos son incorrectos")
            
        }
        if(Cantidad == /[a-zA-Z]/){
            console.log('los datos son incorrectos')

        }
        if(Producto != /[a-zA-z]/){
            console.log('los datos son incorrectos')

        }

    }

}