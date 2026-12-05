export class MealFacade {
  makeMainDish() {
    const builder = new MainDishBuilder();

    builder.makeMeal();

    return builder.getMeal();
  }

  makeVeganDish() {
    const builder = new VeganDishBuilder();

    builder.makeMeal();

    return builder.getMeal();
  }
}
