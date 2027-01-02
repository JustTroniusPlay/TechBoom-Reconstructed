ServerEvents.recipes(event => {
  
  event.custom(
    {
    "type": "immersiveengineering:arc_furnace",
    "additives": [{"tag":"forge:ingots/iron"}],
    "energy": 51200,
    "input": {"tag":"forge:ingots/tin"},
    "results": [
      {
        "base_ingredient": {"item":"gtceu:tin_alloy_ingot"},
        "count": 2
      }
    ],
    "time": 100
  }
  )
})