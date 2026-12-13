ServerEvents.recipes(event => {

    event.replaceInput({id: "thermal:machine_pyrolyzer"},
        "minecraft:nether_bricks",
        "immersivetechnology:reinforced_coke_brick"
    )
   
    event.replaceInput({id: "thermal:machine_pyrolyzer"},
        "minecraft:blaze_rod",
        "create:blaze_burner"
    )
})