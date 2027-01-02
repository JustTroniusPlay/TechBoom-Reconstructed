ServerEvents.recipes(event => {
  
  event.recipes.thermal.smelter(Item.of("immersiveengineering:electron_tube", 2),
  [
    "thermal:signalum_glass",
    "#forge:plates/nickel",
    "#forge:nuggets/copper"
  ],
  0,
  4000).id("techboom:electron_tube_thermal")
  
  event.recipes.thermal.smelter(Item.of("thermal:rf_coil", 1),
  [
    "#forge:rods/long/electrum",
    "#forge:plates/aluminum",
    Item.of("#forge:dusts/redstone", 2)
  ],
  0,
  4800).id("techboom:rf_coil_smelter")
  
  event.recipes.thermal.smelter(Item.of("thermal:rf_coil", 4),
  [
    Item.of("#forge:rods/long/electrum", 4),
    Item.of("immersiveengineering:plate_aluminum", 2),
    Item.of("#forge:dusts/signalum", 2)
  ],
  0,
  4800).id("techboom:rf_coil_signalum")
  
  event.recipes.thermal.smelter(Item.of("gtceu:tin_alloy_ingot", 2),
  [
    "#forge:ingots/iron",
    "#forge:ingots/tin"
  ],
  0,
  3200).id("techboom:thermal_tin_alloy")
})