const pantalla = document.querySelector('.pantalla')
const botones = document.querySelectorAll ('button')

botones.forEach(function(boton){
    boton.addEventListener('click', function(){
        if(boton.textContent === "="){
            pantalla.textContent = eval(pantalla.textContent)
        }else if (boton.textContent === "AC" ){
            pantalla.textContent = "0"
        }else if(boton.textContent === "←") {
            pantalla.textContent = (pantalla.textContent.slice(0, -1))
            if(pantalla.textContent === ""){
                pantalla.textContent = "0"
            }
        }else if (pantalla.textContent === "0" ){
            pantalla.textContent = boton.textContent
        }else{
            pantalla.textContent = pantalla.textContent + boton.textContent
        }
    })
})

