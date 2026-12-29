ServerEvents.recipes(event => {
  
  event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      {"item":"thermal:energy_cell_frame"},
      {"fluid":"thermal:redstone","amount":3600}
    ],
    "result": [{"item":"thermal:energy_cell"}],
    "energy": 4000
  })
})