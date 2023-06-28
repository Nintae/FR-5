const carCatalog = {
  cars: {
    "BMW": "5",
    "Mercedes Benz": "E",
    "Audi": "Q7",
  },
  removeCar(model) {
    delete this.cars[model];
  },
  addCar(model, series) {
    this.cars[model] = series;
  },
  printCatalog() {
    for (const car in this.cars) {
      console.log(`Найден автомобиль: ${car} - Модель: ${this.cars[car]}`);
    }
  },
};

carCatalog.printCatalog();
carCatalog.addCar("Toyota", "Prado");
carCatalog.removeCar("BMW");
console.log(carCatalog.cars);
console.log("BMW" in carCatalog.cars);
