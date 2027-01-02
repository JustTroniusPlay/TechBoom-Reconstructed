ServerEvents.recipes(event => {
  
  event.recipes.thermal.press({
    "type": "thermal:press",
    "ingredients": [
      {"tag":"forge:nuggets/wrought_iron","count":9},
      {"item":"thermal:press_packing_3x3_die"}
    ],
    "result": [{"item":"gtceu:wrought_iron_ingot","count":1}],
    "energy": 2400
  })
  event.recipes.thermal.press('railcraft:crushed_obsidian','#forge:obsidian')
  
  event.recipes.thermal.press('#forge:rods/long/electrum', Item.of('#forge:rods/electrum', 2))
  
  event.recipes.thermal.press('thermal:ruby_block', Item.of('#forge:gems/ruby', 9))
  
event.recipes.thermal.press({
    "type": "thermal:press",
    "ingredients": [
      {"tag":"forge:gems/diamond","count":4},
      {"item":"thermal:press_gear_die"}
    ],
    "result": [{"item":"thermal:diamond_gear","count":1}],
    "energy": 2400
  })
})



