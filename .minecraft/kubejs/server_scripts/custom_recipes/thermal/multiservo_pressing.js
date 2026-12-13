ServerEvents.recipes(event => {
  
  event.recipes.thermal.press(['gtceu:wrought_iron_ingot','thermal:press_packing_3x3_die'], Item.of('gtceu:wrought_iron_nugget', 9))
  event.recipes.thermal.press('railcraft:crushed_obsidian','#forge:obsidian')
})