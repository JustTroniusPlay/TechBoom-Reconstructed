ServerEvents.recipes(event => {

    event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:gems/flint"},
    "result": {"item":"gtceu:flint_dust"},
    "secondaries": [{"chance":0.5,"output":{"item":"gtceu:flint_dust"}}]
  }).id('techboom:ie_flint_dust')
})