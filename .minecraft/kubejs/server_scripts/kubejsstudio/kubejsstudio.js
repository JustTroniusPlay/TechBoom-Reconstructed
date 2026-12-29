


// kubejsstudio custom: ulvcovm:shaped/ulv_electric_motor
ServerEvents.highPriorityData(event => {
    event.addJson(
      'ulvcovm:recipes/shaped/ulv_electric_motor',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["CWR","WMW","RWC"],
        "key": {
          "C": {"item":"gtceu:lead_single_cable"},
          "W": {"item":"gtceu:tin_single_wire"},
          "R": {"tag":"forge:rods/copper"},
          "M": {"tag":"forge:rods/magnetic_iron"}
        },
        "matchSize": false,
        "result": {"item":"ulvcovm:ulv_electric_motor"}
      }
    )
})
// kubejsstudio custom: kubejsstudio:trimotor_white
ServerEvents.highPriorityData(event => {
    event.addJson(
      'kubejsstudio:recipes/trimotor_white',
      {
        "type": "create:mechanical_crafting",
        "pattern": [
          "AAABCBAAA",
          "BCBDEDBCB",
          "EEFFFFFEE",
          "EEGHFHGEE",
          "DEGFIFGED",
          "AEGFFFGEA",
          "DEGHFHGED",
          "AEFFFFFEA",
          "EAEEEEEAE"
        ],
        "key": {
          "A": {"item":"gtceu:double_iron_plate"},
          "B": {"item":"gtceu:steel_turbine_blade"},
          "C": {"item":"create_new_age:reinforced_motor"},
          "D": {"item":"minecraft:glass"},
          "E": {"item":"immersiveengineering:sheetmetal_aluminum"},
          "F": {"item":"immersiveengineering:treated_wood_horizontal"},
          "G": {"item":"gtceu:manganese_foil"},
          "H": {"item":"gtceu:wood_crate"},
          "I": {"item":"immersive_aircraft:bamboo_hopper"}
        },
        "result": {"item":"civilian_aviation:trimotor_white","count":1}
      }
    )
})
// kubejsstudio custom: gtceu:alloy_smelter/coke_oven_brick
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/alloy_smelter/coke_oven_brick',
      {
        "type": "gtceu:alloy_smelter",
        "duration": 40,
        "category": "gtceu:alloy_smelter",
        "tickInputs": {"eu":[{"content":7}]},
        "inputs": {
          "item": [
            {
              "content": {
                "type": "gtceu:sized",
                "count": 1,
                "ingredient": {"item":"gtceu:compressed_coke_clay"}
              }
            },
            {
              "content": {
                "type": "gtceu:sized",
                "count": 1,
                "ingredient": {"item":"gtceu:small_invar_dust"}
              }
            }
          ]
        },
        "outputs": {
          "item": [
            {
              "content": {
                "type": "gtceu:sized",
                "count": 2,
                "ingredient": {"item":"gtceu:coke_oven_brick"}
              }
            }
          ]
        }
      }
    )
})
// kubejsstudio custom: gtceu:shaped/compressed_coke_clay
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/compressed_coke_clay',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": [" X ","SYS","   "],
        "key": {
          "Y": {"item":"gtceu:brick_wooden_form"},
          "X": {"item":"gtceu:compressed_clay"},
          "S": {"item":"tconstruct:grout"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:compressed_coke_clay","count":6}
      }
    )
})
// kubejsstudio custom: thermal:drill_head
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/drill_head',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"tool_components"}],
        "key": {
          "C": {"tag":"forge:storage_blocks/iron"},
          "I": {"tag":"forge:plates/iron"}
        },
        "pattern": [" I ","ICI","III"],
        "result": {"item":"thermal:drill_head"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:saw_blade
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/saw_blade',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"tool_components"}],
        "key": {
          "C": {"tag":"forge:storage_blocks/copper"},
          "I": {"tag":"forge:plates/iron"}
        },
        "pattern": ["II ","ICI"," II"],
        "result": {"item":"thermal:saw_blade"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: kubejsstudio:techboom_vibr_iron
ServerEvents.highPriorityData(event => {
    event.addJson(
      'kubejsstudio:recipes/techboom_vibr_iron',
      {
        "type": "vintageimprovements:vibrating",
        "ingredients": [{"tag":"forge:ingots/iron","count":9}],
        "results": [{"item":"minecraft:iron_block","count":1}],
        "processingTime": 100
      }
    )
})
// kubejsstudio custom: ulvcovm:shaped/ulv_electric_pump
ServerEvents.highPriorityData(event => {
    event.addJson(
      'ulvcovm:recipes/shaped/ulv_electric_pump',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["SFR","sPw","RMC"],
        "key": {
          "S": {"tag":"forge:screws/copper"},
          "R": {"item":"thermal:cured_rubber"},
          "F": {"tag":"forge:rotors/copper"},
          "P": {"item":"gtceu:copper_normal_fluid_pipe"},
          "M": {"item":"ulvcovm:ulv_electric_motor"},
          "C": {"item":"gtceu:lead_single_cable"},
          "s": {"tag":"gtceu:tools/crafting_saws"},
          "w": {"tag":"gtceu:tools/crafting_wrenches"}
        },
        "matchSize": false,
        "result": {"item":"ulvcovm:ulv_electric_pump"}
      }
    )
})
// kubejsstudio custom: thermal:device_water_gen
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/device_water_gen',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"device_water_gen"}],
        "key": {
          "C": {"item":"minecraft:conduit"},
          "G": {"tag":"thermal:glass/hardened"},
          "I": {"tag":"forge:ingots/steel"},
          "P": {"item":"thermal:redstone_servo"},
          "X": [
            {"item":"create:hose_pulley"},
            {"item":"gtceu:infinite_water_cover"}
          ]
        },
        "pattern": ["IXI","GCG","IPI"],
        "result": {"item":"thermal:device_water_gen"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: techboom:liquid_glass_create
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/liquid_glass_create',
      {
        "type": "create:compacting",
        "ingredients": [{"tag":"forge:dusts/glass"}],
        "results": [{"amount":1000,"fluid":"forestry:glass"}],
        "heatRequirement": "heated"
      }
    )
})
// kubejsstudio custom: techboom:batteries_crushing_ie
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/batteries_crushing_ie',
      {
        "type": "immersiveengineering:crusher",
        "energy": 1000,
        "input": {"tag":"techboom:empty_battery"},
        "result": {"base_ingredient": {"item":"railcraft:charge_terminal"},"count": 2},
        "secondaries": [
          {
            "chance": 1,
            "output": {"item":"railcraft:charge_spool_medium"}
          },
          {
            "chance": 1,
            "output": {"base_ingredient": {"item":"railcraft:slag"}, "count": 4}
          },
          {"chance":0.5,"output":{"base_ingredient": {"item":"railcraft:slag"}, "count": 2}}
        ],
        "time": 100
      }
    )
})
// kubejsstudio custom: techboom:charged_grav_gun_create
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/charged_grav_gun_create',
      {
        "type": "create_new_age:energising",
        "energy_needed": 1000000,
        "ingredients": [{"item":"gravitygun:gravity_gun"}],
        "results": [{"item":"gravitygun:gravity_gun_supercharged"}]
      }
    )
})
// kubejsstudio custom: gtceu:shaped/flint_and_steel
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/flint_and_steel',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["G","F","S"],
        "key": {
          "G": {"tag":"forge:small_gears/iron"},
          "F": {"item":"minecraft:flint"},
          "S": {"tag":"forge:small_springs/iron"}
        },
        "matchSize": false,
        "result": {"item":"minecraft:flint_and_steel","nbt":{"Damage":0}}
      }
    )
})
// kubejsstudio custom: techboom:cutting_diamond_plate
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/cutting_diamond_plate',
      {
        "type": "create:sequenced_assembly",
        "ingredient": {"tag":"forge:storage_blocks/diamond"},
        "results": [{"count":9,"item":"gtceu:diamond_plate"}],
        "sequence": [
          {
            "type": "create:filling",
            "ingredients": [
              {"item":"gtceu:raw_diamond_block"},
              {"amount":100,"tag":"forge:water"}
            ],
            "results": [{"item":"gtceu:raw_diamond_block"}]
          },
          {
            "type": "create:cutting",
            "ingredients": [{"item":"gtceu:raw_diamond_block"}],
            "results": [{"item":"gtceu:raw_diamond_block"}]
          }
        ],
        "transitionalItem": {"item":"gtceu:raw_diamond_block"}
      }
    )
})
// kubejsstudio custom: techboom:diamond_plate
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/diamond_plate',
      {
        "type": "unknown",
        "result": {"item":"gtceu:diamond_plate","count":9},
        "ingredients": [
          {"tag":"gtceu:tools/crafting_saws"},
          {"item":"minecraft:diamond"},
          {"item":"minecraft:water_bucket"}
        ]
      }
    )
})
// kubejsstudio custom: gtceu:shaped/anvil
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/anvil',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["BBB","SBS","PBP"],
        "key": {
          "B": {"tag":"forge:storage_blocks/iron"},
          "S": {"tag":"forge:rods/iron"},
          "P": {"tag":"forge:plates/iron"}
        },
        "matchSize": false,
        "result": {"item":"minecraft:anvil"}
      }
    )
})
// kubejsstudio custom: techboom:rose_quartz_basin
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/rose_quartz_basin',
      {
        "type": "createdieselgenerators:basin_fermenting",
        "ingredients": [
          {"tag":"forge:dusts/quartz"},
          {"fluid":"immersiveengineering:redstone_acid","amount":1000}
        ],
        "processingTime": 120,
        "results": [{"item":"create:rose_quartz"}]
      }
    )
})
// kubejsstudio custom: techboom:redstone_acid
ServerEvents.recipes(event => {
    event.shaped(
      'immersiveengineering:redstone_acid_bucket',
      ['#A#', '#B#'],
      {
        '#': 'minecraft:redstone',
        'A': '#gtceu:tools/crafting_mallets',
        'B': 'minecraft:water_bucket'
      }
    ).id('techboom:redstone_acid').replaceIngredient('minecraft:water_bucket', 'minecraft:air')
})
// kubejsstudio custom: thermal:augments/dynamo_throttle_augment
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/dynamo_throttle_augment',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"dynamo_augments"}],
        "key": {
          "E": {"tag":"forge:gears/electrum"},
          "l": {"tag":"forge:plates/lead"}
        },
        "pattern": [" l ","lEl"," l "],
        "result": {"item":"thermal:dynamo_throttle_augment"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casting/scorched/brick_composite
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casting/scorched/brick_composite',
      {
        "type": "tconstruct:casting_table",
        "cast": {"item":"tconstruct:soul_glass_pane"},
        "cast_consumed": true,
        "cooling_time": 50,
        "fluid": {"amount":125,"tag":"forge:magma"},
        "result": "tconstruct:scorched_brick"
      }
    )
})
// kubejsstudio custom: forestry:carpenter/hardened_casing
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/hardened_casing',
      {
        "type": "forestry:carpenter",
        "box": [{"item":"forestry:impregnated_casing"}],
        "liquid": {"Amount":5000,"FluidName":"minecraft:lava"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "X": {"tag":"forge:plates/diamond"},
            "Y": {"item":"railcraft:zinc_gear"},
            "Z": {"tag":"forge:rods/osmium"},
            "R": {"item":"thermal:redstone_servo"},
            "C": {"item":"forestry:circuit_board_refined"}
          },
          "pattern": ["XYX","ZRZ","XCX"],
          "result": {"item":"forestry:hardened_machine"},
          "show_notification": true
        },
        "time": 75
      }
    )
})
// kubejsstudio custom: forestry:fabricator/electron_tubes/flexible_casing
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/fabricator/electron_tubes/flexible_casing',
      {
        "type": "forestry:fabricator",
        "molten": {"Amount":8000,"FluidName":"forestry:glass"},
        "plan": [{"item":"thermal:rf_coil"}],
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "#": {"tag":"forge:ingots/beryllium"},
            "B": {"item":"thermal:cured_rubber"},
            "E": {"item":"thermal:redstone_servo"},
            "G": {"tag":"forge:gears/brass"}
          },
          "pattern": ["#E#","BGB","#E#"],
          "result": {"item":"forestry:flexible_casing"},
          "show_notification": true
        }
      }
    )
})
// kubejsstudio custom: forestry:carpenter/circuits/enhanced
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/circuits/enhanced',
      {
        "type": "forestry:carpenter",
        "box": [{"item":"gtceu:sticky_resin"}],
        "liquid": {"Amount":1000,"FluidName":"minecraft:water"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "#": {"tag":"forge:ingots/bronze"},
            "R": {"tag":"forge:dusts/redstone"},
            "P": {"tag":"forge:sawdust"}
          },
          "pattern": ["RPR","###","RPR"],
          "result": {"item":"forestry:circuit_board_enhanced"},
          "show_notification": true
        },
        "result": {
          "Count": 1,
          "id": "forestry:circuit_board_enhanced",
          "tag": {"T":1}
        },
        "time": 40
      }
    )
})
// kubejsstudio custom: forestry:carpenter/circuits/intricate
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/circuits/intricate',
      {
        "type": "forestry:carpenter",
        "box": [{"tag":"forge:plates/gold"}],
        "liquid": {"Amount":100,"FluidName":"gtceu:glue"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "#": {"item":"railcraft:gold_electrode"},
            "R": {"tag":"forge:dusts/redstone"},
            "P": {"tag":"forge:sawdust"}
          },
          "pattern": ["RPR","R#R","RPR"],
          "result": {"item":"forestry:circuit_board_intricate"},
          "show_notification": true
        },
        "result": {
          "Count": 1,
          "id": "forestry:circuit_board_intricate",
          "tag": {"T":3}
        },
        "time": 80
      }
    )
})
// kubejsstudio custom: forestry:carpenter/circuits/refined
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/circuits/refined',
      {
        "type": "forestry:carpenter",
        "box": [{"tag":"forge:plates/iron"}],
        "liquid": {"Amount":100,"FluidName":"gtceu:glue"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "#": {"item":"railcraft:iron_electrode"},
            "R": {"tag":"forge:dusts/redstone"},
            "P": {"tag":"forge:sawdust"}
          },
          "pattern": ["RPR","R#R","RPR"],
          "result": {"item":"forestry:circuit_board_refined"},
          "show_notification": true
        },
        "result": {
          "Count": 1,
          "id": "forestry:circuit_board_refined",
          "tag": {"T":2}
        },
        "time": 80
      }
    )
})
// kubejsstudio custom: forestry:carpenter/circuits/basic
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/circuits/basic',
      {
        "type": "forestry:carpenter",
        "box": [{"tag":"forge:plates/tin"}],
        "liquid": {"Amount":100,"FluidName":"gtceu:glue"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {
            "#": {"item":"railcraft:tin_electrode"},
            "R": {"tag":"forge:dusts/redstone"},
            "P": {"tag":"forge:sawdust"}
          },
          "pattern": ["RPR","R#R","RPR"],
          "result": {"item":"forestry:circuit_board_basic"},
          "show_notification": true
        },
        "result": {
          "Count": 1,
          "id": "forestry:circuit_board_basic",
          "tag": {"T":0}
        },
        "time": 20
      }
    )
})
// kubejsstudio custom: forestry:carpenter/impregnated_casing
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/carpenter/impregnated_casing',
      {
        "type": "forestry:carpenter",
        "box": [{"tag":"forge:frames/wood"}],
        "liquid": {"Amount":250,"FluidName":"forestry:seed_oil"},
        "recipe": {
          "type": "minecraft:crafting_shaped",
          "category": "misc",
          "key": {"#":{"tag":"minecraft:logs"}},
          "pattern": ["###","# #","###"],
          "result": {"item":"forestry:impregnated_casing"},
          "show_notification": true
        },
        "time": 50
      }
    )
})
// kubejsstudio custom: create:mixing/compat/ae2/fluix_crystal
ServerEvents.highPriorityData(event => {
    event.addJson(
      'create:recipes/mixing/compat/ae2/fluix_crystal',
      {
        "type": "create:mixing",
        "conditions": [{"type":"forge:mod_loaded","modid":"ae2"}],
        "ingredients": [
          {"item":"ae2:charged_certus_quartz_crystal"},
          {"tag":"forge:dusts/quartz"},
          {"amount":1000,"fluid":"immersiveengineering:redstone_acid","nbt":{}}
        ],
        "results": [{"count":2,"item":"ae2:fluix_crystal"}]
      }
    )
})
// kubejsstudio custom: gtceu:shaped/electronic_circuit_lv
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/electronic_circuit_lv',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["RPR","VBV","CCC"],
        "key": {
          "R": {"item":"gtceu:resistor"},
          "P": {"tag":"forge:plates/steel"},
          "V": [
            {"item":"gtceu:vacuum_tube"},
            {"item":"create:electron_tube"},
            {"item":"immersiveengineering:electron_tube"},
            {"item":"forestry:electron_tube_gold"}],
          "B":[ {"item":"gtceu:resin_printed_circuit_board"},
          {"item":"immersiveengineering:circuit_board"},
          {"item":"forestry:circuit_board_intricate"},
          {"item":"create_new_age:blank_circuit"}],
          "C": {"item":"gtceu:red_alloy_single_cable"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:basic_electronic_circuit"}
      }
    )
})
// kubejsstudio custom: gtceu:shapeless/red_alloy_cable_1
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shapeless/red_alloy_cable_1',
      {
        "type": "minecraft:crafting_shapeless",
        "ingredients": [
          [{"item":"gtceu:red_alloy_single_wire"},{"item":"immersiveengineering:wirecoil_redstone"}],
          {"item":"gtceu:rubber_plate"}
        ],
        "result": {"item":"gtceu:red_alloy_single_cable","count":1}
      }
    )
})
// kubejsstudio custom: ulvcovm:shaped/ulv_electric_conveyor
ServerEvents.highPriorityData(event => {
    event.addJson(
      'ulvcovm:recipes/shaped/ulv_electric_conveyor',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["RRR","MCM","RRR"],
        "key": {
          "R": {"tag":"techboom:resins"},
          "M": {"item":"gtceu:small_copper_gear"},
          "C": {"item":"ulvcovm:ulv_electric_motor"}
        },
        "matchSize": false,
        "result": {"item":"ulvcovm:ulv_conveyor_module"}
      }
    )
})
// kubejsstudio custom: forestry:smelter/brass_from_raw_materials
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/smelter/brass_from_raw_materials',
      {
        "type": "forestry:smelter",
        "inputs": [
          {
            "count": 1,
            "ingredient": {"tag":"forge:raw_materials/copper"}
          },
          {"count":1,"ingredient":{"tag":"forge:raw_materials/zinc"}}
        ],
        "output": {"count":2,"ingredient":{"item":"create:brass_ingot"}},
        "processingTime": 40,
        "temperature": 0
      }
    )
})
// kubejsstudio custom: forestry:smelter/brass_from_ingots
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/smelter/brass_from_ingots',
      {
        "type": "forestry:smelter",
        "inputs": [
          {"count":1,"ingredient":{"tag":"forge:ingots/copper"}},
          {"count":1,"ingredient":{"tag":"forge:ingots/zinc"}}
        ],
        "output": {"count":2,"ingredient":{"item":"create:brass_ingot"}},
        "processingTime": 40,
        "temperature": 0
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casting/metal/rose_gold/ingot_gold_cast
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casting/metal/rose_gold/ingot_gold_cast',
      {
        "type": "tconstruct:casting_table",
        "cast": {"tag":"tconstruct:casts/multi_use/ingot"},
        "cooling_time": 65,
        "fluid": {"amount":144,"fluid":"gtceu:rose_gold"},
        "result": {"item":"gtceu:rose_gold_ingot"}
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casting/metal/rose_gold/ingot_sand_cast
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casting/metal/rose_gold/ingot_sand_cast',
      {
        "type": "tconstruct:casting_table",
        "cast": {"tag":"tconstruct:casts/single_use/ingot"},
        "cast_consumed": true,
        "cooling_time": 65,
        "fluid": {"amount":144,"fluid":"gtceu:rose_gold"},
        "result": {"item":"gtceu:rose_gold_ingot"}
      }
    )
})
// kubejsstudio custom: immersiveengineering:crafting/rs_engineering
ServerEvents.highPriorityData(event => {
    event.addJson(
      'immersiveengineering:recipes/crafting/rs_engineering',
      {
        "type": "immersiveengineering:turn_and_copy",
        "category": "misc",
        "key": {
          "c": {"tag":"forge:gears/copper"},
          "i": {"tag":"forge:sheetmetals/iron"},
          "r": {"item":"immersiveengineering:wirecoil_redstone"}
        },
        "pattern": ["iri","rcr","iri"],
        "quarter_turn": true,
        "result": {"count":4,"item":"immersiveengineering:rs_engineering"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/upgrade_augment_3
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/upgrade_augment_3',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"upgrade_augments"}],
        "key": {
          "G": {"item":"thermal:enderium_glass"},
          "I": {"tag":"forge:plates/enderium"},
          "R": {"tag":"forge:gears/lumium"},
          "X": {"item":"thermal:upgrade_augment_2"}
        },
        "pattern": ["IGI","RXR","IGI"],
        "result": {"item":"thermal:upgrade_augment_3"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/upgrade_augment_2
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/upgrade_augment_2',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"upgrade_augments"}],
        "key": {
          "G": {"item":"thermal:obsidian_glass"},
          "I": {"tag":"forge:plates/electrum"},
          "R": {"tag":"forge:gears/signalum"},
          "X": {"item":"thermal:upgrade_augment_1"}
        },
        "pattern": ["IGI","RXR","IGI"],
        "result": {"item":"thermal:upgrade_augment_2"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/upgrade_augment_1
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/upgrade_augment_1',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"upgrade_augments"}],
        "key": {
          "G": {"tag":"techboom:electron_tubes_upgrade"},
          "I": {"tag":"forge:plates/invar"},
          "R": {"tag":"forge:dusts/cinnabar"},
          "X": {"tag":"forge:gears/gold"}
        },
        "pattern": ["IGI","RXR","IGI"],
        "result": {"item":"thermal:upgrade_augment_1"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:machines/smelter/smelter_alloy_enderium
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/machines/smelter/smelter_alloy_enderium',
      {
        "type": "thermal:smelter",
        "result": [{"item":"thermal:enderium_ingot","count":2}],
        "energy": 16000,
        "ingredients": [
          {
            "value": [{"tag":"forge:ingots/lead"},{"tag":"forge:dusts/lead"}],
            "count": 3
          },
          {"tag":"forge:ingots/platinum"},
          {
            "value": [
              //{"tag":"forge:ender_pearls"},
              {"tag":"forge:dusts/ender_pearl"}
            ],
            "count": 2
          }
        ]
      }
    )
})
// kubejsstudio custom: thermal:augments/potion_duration_augment
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/potion_duration_augment',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"potion_augments"}],
        "key": {
          "G": {"tag":"forge:gears/lumium"},
          "I": {"tag":"forge:ingots/copper"},
          "X": {"item":"thermal:signalum_glass"}
        },
        "pattern": [" G ","IXI"," G "],
        "result": {"item":"thermal:potion_duration_augment"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/potion_amplifier_augment
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/potion_amplifier_augment',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"potion_augments"}],
        "key": {
          "G": {"tag":"forge:gears/signalum"},
          "I": {"tag":"forge:ingots/copper"},
          "X": {"item":"thermal:lumium_glass"}
        },
        "pattern": [" G ","IXI"," G "],
        "result": {"item":"thermal:potion_amplifier_augment"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/dynamo_fuel_augment
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/dynamo_fuel_augment',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"dynamo_augments"}],
        "key": {
          "G": {"tag":"forge:gears/lead"},
          "L": {"tag":"forge:plates/lumium"},
          "X": {"item":"thermal:signalum_glass"}
        },
        "pattern": [" G ","LXL"," G "],
        "result": {"item":"thermal:dynamo_fuel_augment"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:augments/dynamo_output_augment
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/augments/dynamo_output_augment',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"dynamo_augments"}],
        "key": {
          "G": {"tag":"forge:gears/silver"},
          "S": {"tag":"forge:plates/signalum"},
          "X": {"item":"thermal:lumium_glass"}
        },
        "pattern": [" G ","SXS"," G "],
        "result": {"item":"thermal:dynamo_output_augment"},
        "show_notification": true
      }
    )
})
// kubejsstudio custom: thermal:machines/smelter/smelter_glass_obsidian
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/machines/smelter/smelter_glass_obsidian',
      {
        "type": "thermal:smelter",
        "ingredients": [
          {"item":"railcraft:crushed_obsidian","count":1},
          {
            "value": [{"tag":"forge:dusts/quartz"}],
            "count": 1
          },
          {"tag":"railcraft:strengthened_glass","count":1}
        ],
        "result": [{"item":"thermal:obsidian_glass","count":2}],
        "energy": 4800
      }
    )
})
// kubejsstudio custom: mekanismgenerators:generator/wind
ServerEvents.highPriorityData(event => {
    event.addJson(
      'mekanismgenerators:recipes/generator/wind',
      {
        "type": "mekanism:mek_data",
        "key": {
          "A": {"tag":"mekanism:alloys/infused"},
          "C": {"tag":"forge:circuits/basic"},
          "E": {"item":"mekanism:energy_tablet"},
          "O": {"tag":"forge:ingots/osmium"},
          "X": {"item":"immersiveengineering:windmill"}
        },
        "pattern": ["OXO","OAO","ECE"],
        "result": {"item":"mekanismgenerators:wind_generator"}
      }
    )
})
// kubejsstudio custom: thermal:compat/tconstruct/chiller_tconstruct_gold_ingot
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/compat/tconstruct/chiller_tconstruct_gold_ingot',
      {
        "type": "thermal:chiller",
        "ingredients": [
          {"fluid":"gtceu:gold","amount":144},
          {"item":"thermal:chiller_ingot_cast"}
        ],
        "result": [{"item":"minecraft:gold_ingot","count":1}],
        "energy": 4800,
        "conditions": [{"type":"thermal:flag","flag":"mod_tconstruct"}]
      }
    )
})
// kubejsstudio custom: forestry:centrifuge/honey_comb
ServerEvents.highPriorityData(event => {
    event.addJson(
      'forestry:recipes/centrifuge/honey_comb',
      {
        "type": "forestry:centrifuge",
        "input": {"item":"forestry:bee_comb_honey"},
        "products": [
          {"chance":1,"item":"forestry:beeswax"},
          {"chance":0.9,"item":"forestry:honey_drop"},
          {"chance":0.8,"item":"gtceu:sticky_resin"},
          {"chance":0.8,"item":"gtceu:small_copper_dust"},
          {"chance":0.5,"item":"gtceu:small_copper_dust"},
          {"chance":0.35,"item":"gtceu:tiny_tin_dust"},
          {"chance":0.2,"item":"gtceu:tiny_tin_dust"},
          {"chance":0.1,"item":"gtceu:tiny_redstone_dust"},
          {"chance":0.05,"item":"crusty_chunks:aluminum_tiny_dust"}
        ],
        "time": 20
      }
    )
})
// kubejsstudio custom: gtceu:shaped/steam_extractor_bronze
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/steam_extractor_bronze',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["XXX","PMG","XXX"],
        "key": {
          "M": {"item":"gtceu:bronze_machine_casing"},
          "X": {"item":"gtceu:bronze_small_fluid_pipe"},
          "P": {"tag":"forge:pistons"},
          "G": {"tag":"forge:glass"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:lp_steam_extractor"}
      }
    )
})
// kubejsstudio custom: techboom:immersive_planks_to_gtceu
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/immersive_planks_to_gtceu',
      {
        "type": "shaped",
        "result": {"item":"gtceu:treated_wood_planks","count":4},
        "pattern": ["##","##"],
        "key": {
          "#": {"item":"immersiveengineering:treated_wood_horizontal"}
        }
      }
    )
})
// kubejsstudio custom: techboom:gtceu_planks_to_immersive
ServerEvents.highPriorityData(event => {
    event.addJson(
      'techboom:recipes/gtceu_planks_to_immersive',
      {
        "type": "shaped",
        "result": {
          "item": "immersiveengineering:treated_wood_horizontal",
          "count": 4
        },
        "pattern": ["##","##"],
        "key": {"#":{"item":"gtceu:treated_wood_planks"}}
      }
    )
})
// kubejsstudio custom: thermal:compat/tconstruct_ie/chiller_tconstruct_ie_iron_rod
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/compat/tconstruct_ie/chiller_tconstruct_ie_iron_rod',
      {
        "type": "thermal:chiller",
        "ingredients": [
          {"fluid":"gtceu:iron","amount":72},
          {"item":"thermal:chiller_rod_cast"}
        ],
        "result": [{"item":"immersiveengineering:stick_iron"}],
        "energy": 2400,
        "conditions": [
          {"type":"thermal:flag","flag":"mod_tconstruct"},
          {"type":"thermal:flag","flag":"mod_immersiveengineering"}
        ]
      }
    )
})
// kubejsstudio custom: gtceu:shaped/fluid_filter_lazurite
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/fluid_filter_lazurite',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["XXX","XYX","XXX"],
        "key": {
          "X": {"tag":"forge:foils/zinc"},
          "Y": {"tag":"forge:gems/lazurite"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:fluid_filter"}
      }
    )
})
// kubejsstudio custom: gtceu:shaped/fluid_filter_lapis
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/fluid_filter_lapis',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["XXX","XYX","XXX"],
        "key": {
          "X": {"tag":"forge:foils/zinc"},
          "Y": {"tag":"forge:gems/lapis"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:fluid_filter"}
      }
    )
})
// kubejsstudio custom: gtceu:shaped/fluid_filter_sodalite
ServerEvents.highPriorityData(event => {
    event.addJson(
      'gtceu:recipes/shaped/fluid_filter_sodalite',
      {
        "type": "minecraft:crafting_shaped",
        "pattern": ["XXX","XYX","XXX"],
        "key": {
          "X": {"tag":"forge:foils/zinc"},
          "Y": {"tag":"forge:gems/sodalite"}
        },
        "matchSize": false,
        "result": {"item":"gtceu:fluid_filter"}
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casting/scorched/foundry_controller
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casting/scorched/foundry_controller',
      {
        "type": "tconstruct:retextured_casting_basin",
        "cast": {"tag":"tconstruct:foundry_bricks"},
        "cast_consumed": true,
        "cooling_time": 221,
        "fluid": {"amount":1152,"tag":"tconstruct:molten_hepatizon"},
        "result": "tconstruct:foundry_controller"
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casts/gold/wires
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casts/gold/wires',
      {
        "type": "tconstruct:casting_table",
        "cast": {"item":"immersiveengineering:mold_wire"},
        "cast_consumed": true,
        "cooling_time": 85,
        "fluid": {"amount":144,"fluid":"gtceu:electrum"},
        "result": "tconstruct:wire_cast",
        "switch_slots": true
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casts/gold/gears
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casts/gold/gears',
      {
        "type": "tconstruct:casting_table",
        "cast": {"tag":"techboom:casts_gear"},
        "cast_consumed": true,
        "cooling_time": 85,
        "fluid": {"amount":144,"fluid":"gtceu:rose_gold"},
        "result": "tconstruct:gear_cast",
        "switch_slots": true
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casts/gold/rods
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casts/gold/rods',
      {
        "type": "tconstruct:casting_table",
        "cast": {"tag":"techboom:casts_rod"},
        "cast_consumed": true,
        "cooling_time": 85,
        "fluid": {"amount":144,"fluid":"gtceu:gold"},
        "result": "tconstruct:rod_cast",
        "switch_slots": true
      }
    )
})
// kubejsstudio custom: tconstruct:smeltery/casts/gold/plates
ServerEvents.highPriorityData(event => {
    event.addJson(
      'tconstruct:recipes/smeltery/casts/gold/plates',
      {
        "type": "tconstruct:casting_table",
        "cast": {"tag":"techboom:casts_plate"},
        "cast_consumed": true,
        "cooling_time": 85,
        "fluid": {"amount":144,"fluid":"gtceu:brass"},
        "result": "tconstruct:plate_cast",
        "switch_slots": true
      }
    )
})
// kubejsstudio custom: thermal:energy_cell_frame
ServerEvents.highPriorityData(event => {
    event.addJson(
      'thermal:recipes/energy_cell_frame',
      {
        "type": "minecraft:crafting_shaped",
        "category": "misc",
        "conditions": [{"type":"thermal:flag","flag":"energy_cell_frame"}],
        "key": {
          "P": {"tag":"forge:plates/iron"},
          "G": {"tag":"forge:glass"},
          "I": {"tag":"forge:ingots/lead"},
          "R": {"item":"thermal:cured_rubber"},
          "C": {"item":"thermal:rf_coil"}
        },
        "pattern": ["IPI","RGR","ICI"],
        "result": {"item":"thermal:energy_cell_frame"},
        "show_notification": true
      }
    )
})
