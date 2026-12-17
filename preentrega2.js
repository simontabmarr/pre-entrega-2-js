let total = 0;
let opcion = prompt("Ingrese una opción: \n1. cocacola \n2. hamburguesa \n3. pancho \n4. helado");

while (opcion !== null && opcion.toUpperCase() !== "SALIR") {
    if (opcion === "1") {
        total += 150;
        alert("Cocacola agregada al carrito. Total: $" + total);
    } else if (opcion === "2") {
        total += 300;
        alert("Hamburguesa agregada al carrito. Total: $" + total);
    } else if (opcion === "3") {
        total += 200;
        alert("Pancho agregado al carrito. Total: $" + total);
    } else if (opcion === "4") {
        total += 100;
        alert("Helado agregado al carrito. Total: $" + total);
    }

    opcion = prompt ("Queres agregar algo mas? \n1. cocacola \n2. hamburguesa \n3. pancho \n4. helado \nEscriba 'salir' para finalizar la compra.");
}

if (total>0){
    alert("Gracias por su compra. Total a pagar: $" + total);
} else {
    alert("No seleccionaste ninguna comida, te vas a cagar de hambre");
    console.log("el usuario no compro na...");
}