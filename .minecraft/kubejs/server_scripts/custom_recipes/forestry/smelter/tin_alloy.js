ServerEvents.recipes(event => {
  
  event.custom({
    "type": "forestry:smelter",
    "inputs": [
      {"count":1,"ingredient":{"tag":"forge:ingots/tin"}},
      {"count":1,"ingredient":{"tag":"forge:ingots/iron"}}
    ],
    "output": {"count":2,"ingredient":{"item":"gtceu:tin_alloy_ingot"}},
    "processingTime": 20,
    "temperature": 0
  }).id("techboom:forestry_tin_alloy");
})