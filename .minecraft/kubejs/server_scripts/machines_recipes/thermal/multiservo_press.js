ServerEvents.recipes(event => {

    event.replaceInput({id: "thermal:machine_press"},
        "minecraft:iron_block",
        "railcraft:steel_anvil"
    )
})