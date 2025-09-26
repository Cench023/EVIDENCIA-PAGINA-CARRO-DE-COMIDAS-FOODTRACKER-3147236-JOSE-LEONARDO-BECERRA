document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#loginForm");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const correo = document.querySelector("#username").value.trim();
    const clave = document.querySelector("#password").value.trim();

  
    const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patronCorreo.test(correo)) {
      alert("El correo ingresado no es válido.");
      return;
    }

   
    const patronClave = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    const esClaveValida = patronClave.test(clave);

    if (!esClaveValida) {
      alert("La contraseña debe tener mínimo 6 caracteres, incluyendo letras y números.");
      return;
    }

    console.log("Datos correctos, procesando acceso...");
    
    
    window.location.href = "./views/home.html";
  });
});
