ServerEvents.recipes(event => {
  
  event.recipes.thermal.smelter(Item.of("immersiveengineering:electron_tube", 4),
  [
    "thermal:signalum_glass",
    "#forge:plates/nickel",
    "#forge:nuggets/copper"
  ],
  0,
  4000).id("techboom:electron_tube_thermal")
})