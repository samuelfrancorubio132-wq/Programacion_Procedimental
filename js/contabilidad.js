var ventas = document.getElementById("Ventas");
var Fecha = document.getElementById("Fecha");
var Valor = document.getElementById("Valor");
var Ingresos = document.getElementById("Ingresos");
var Egresos = document.getElementById("Egresos");
var Concepto = document.getElementById("Concepto")
function ValidarDatos (Ventas) {
    if (Ventas == '' && Fecha == ''&&Valor == '' &&Ingresos == '' &&Egresos == '' &&Concepto == ''){
        console.log("los campos estan vacios")

    }
    else{
        if(Ventas!= ''){
            console.log("los campos estan vacios")
        }
        if(Fecha == /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }
        if (Ingresos == /[a-zA-Z]/){
            console.log("los datos son incorrectos")
        }
        if (Egresos == /[a-zA-Z]/){
            console.log("los datos son incorrectos")
        }
        if(Valor == /[a-zA-Z]/){
            console.log('los datos son incorrectos')
        }
    }
}