const app =Vue.createApp({ //Vue se escribe con la V mayuscula
data(){ //funcion,metodo: que retorna un objeto, y debo ir escrita asin tal cual. y se instancia usando doble corchete
    return{
        tasks: 'ganar dinero',    
        tasks2: 'pagar la luz'
    }
}
}); // Crear la aplicacion

app.mount('#tasks'); //esto es para que vue sepa donde va a estar
// aqui conectamos el js con el html^^^^

// un objeto siempre tiene clave/valor