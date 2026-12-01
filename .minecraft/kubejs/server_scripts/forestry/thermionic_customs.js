ServerEvents.recipes(event => {
  
  event.custom(
    {
    "type": "forestry:fabricator",
    "molten": {"Amount":4000,"FluidName":"forestry:glass"},
    "plan": [{"item":"thermal:rf_coil"}],
    "recipe": {
      "type": "minecraft:crafting_shaped",
      "category": "misc",
      "key": {
        "#": {"tag":"forge:ingots/osmium"},
        "E": {"item":"railcraft:rebar"},
        "G": {"item":"forestry:hardened_machine"},
        "$": {"tag": "forge:ingots/steel"}
      },
      "pattern": ["#E#","EGE","$E$"],
      "result": {"item":"thermal:machine_frame"},
      "show_notification": true
    }
  }).id('techboom:machine_frame_fabricator')
})