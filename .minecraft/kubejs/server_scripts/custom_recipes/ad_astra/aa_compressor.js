ServerEvents.recipes(event => {
  
  event.custom({
    "type": "ad_astra:compressing",
    "cookingtime": 1000,
    "energy": 20,
    "ingredient": {"tag":"forge:gems/diamond"},
    "result": {"count":1,"id":"gtceu:diamond_plate"}
  })
  
  event.custom({
    "type": "ad_astra:compressing",
    "cookingtime": 200,
    "energy": 20,
    "ingredient": {"tag":"forge:ingots/osmium"},
    "result": {"count":2,"id":"vintageimprovements:osmium_rod"}
  })
})