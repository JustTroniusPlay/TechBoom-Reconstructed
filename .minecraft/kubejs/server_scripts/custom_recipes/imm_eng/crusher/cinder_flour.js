ServerEvents.recipes(event => {

    event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:netherrack"},
    "result": {"item":"create:cinder_flour"},
    "secondaries": [{"chance":0.5,"output":{"item":"create:cinder_flour"}}]
  }).id('techboom:ie_cinder_flour')
})