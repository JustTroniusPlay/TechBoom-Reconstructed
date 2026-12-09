ServerEvents.recipes(event => {

    event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:sand"},
    "result": {"item":"gtceu:quartz_sand_dust"},
    "secondaries": [{"chance":0.5,"output":{"item":"gtceu:quartz_sand_dust"}}]
  }).id('techboom:ie_quartz_sand')
})