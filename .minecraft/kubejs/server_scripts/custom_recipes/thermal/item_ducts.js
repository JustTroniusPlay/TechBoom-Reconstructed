ServerEvents.recipes(event => {

event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      {"item":'modernitemducts:item_duct'},
      {"fluid":"thermal:redstone","amount":100}
    ],
    "result": [Item.of('modernitemducts:item_duct', '{BlockStateTag:{weight:"dense"}}')],
    "energy": 2000
  })
  
event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      {"item":'modernitemducts:item_duct'},
      {"fluid":"gtceu:beryllium","amount":144}
    ],
    "result": [Item.of('modernitemducts:item_duct', '{BlockStateTag:{weight:"vacuum"}}')],
    "energy": 2000
  })
  
  event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      Item.of('modernitemducts:item_duct'),
      {"fluid":"gtceu:electrum","amount":288}
    ],
    "result": [Item.of('modernitemducts:fast_item_duct')],
    "energy": 4000
  })
  
  event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      {"item":'modernitemducts:fast_item_duct'},
      {"fluid":"gtceu:beryllium","amount":144}
    ],
    "result": [Item.of('modernitemducts:fast_item_duct', '{BlockStateTag:{weight:"vacuum"}}')],
    "energy": 2000
  })
  
  event.custom({
    "type": "thermal:bottler",
    "ingredients": [
      {"item":'modernitemducts:fast_item_duct'},
      {"fluid":"thermal:redstone","amount":100}
    ],
    "result": [Item.of('modernitemducts:fast_item_duct', '{BlockStateTag:{weight:"dense"}}')],
    "energy": 2000
  })
  
  
})