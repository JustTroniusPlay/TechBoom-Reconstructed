ServerEvents.recipes(event => {
  
  event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:sand"},
    "result": {"item":"gtceu:quartz_sand_dust"},
    "secondaries": [{"chance":0.5,"output":{"item":"gtceu:quartz_sand_dust"}}]
  }).id('techboom:ie_quartz_sand')
  
  event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:gems/flint"},
    "result": {"item":"gtceu:flint_dust"},
    "secondaries": [{"chance":0.5,"output":{"item":"gtceu:flint_dust"}}]
  }).id('techboom:ie_flint_dust')
  
  event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:netherrack"},
    "result": {"item":"create:cinder_flour"},
    "secondaries": [{"chance":0.5,"output":{"item":"create:cinder_flour"}}]
  }).id('techboom:ie_cinder_flour')
})