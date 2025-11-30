//SAMUEL PUERTO 3203084
export class Gift {
  constructor(id, gift, tipo, tiempo, precio = 0, imagen = ""){
    this.id = id;
    this.gift = gift;
    this.tipo = tipo;
    this.tiempo = tiempo;
    this.precio = Number(precio) || 0;
    this.imagen = imagen || "";
  }
}

