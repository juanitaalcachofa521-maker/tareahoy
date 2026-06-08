function validar(){

    let nombre =
    document.getElementById("nombre").value;

    let correo =
    document.getElementById("correo").value;

    let password =
    document.getElementById("password").value;

    let mensaje =
    document.getElementById("mensaje");

    if(nombre == "" ||
       correo == "" ||
       password == ""){

        mensaje.innerHTML =
        "Complete todos los campos";

        mensaje.style.color = "red";

    }else{

        mensaje.innerHTML =
        "Formulario enviado";

        mensaje.style.color = "green";

    }

}