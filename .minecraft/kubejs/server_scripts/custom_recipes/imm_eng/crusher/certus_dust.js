ServerEvents.recipes(event => {

    event.custom({
    "type": "immersiveengineering:crusher",
    "energy": 1600,
    "input": {"tag":"forge:gems/certus_quartz"},
    "result": {"item":"ae2:certus_quartz_dust"},
    "secondaries": []
  }).id('techboom:ie_certus_quartz_dust')
})