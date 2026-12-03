ServerEvents.recipes(event => {
  
  event.custom({
    "type": "forestry:smelter",
    "inputs": [
      {"count":1,"ingredient":{"tag":"forge:dusts/quartz_sand"}},
      {"count":1,"ingredient":{"tag":"forge:small_dusts/flint"}}
    ],
    "output": {"count":2,"ingredient":{"item":"minecraft:glass_pane"}},
    "processingTime": 20,
    "temperature": 0
  }).id("techboom:forestry_glass_pane");
})