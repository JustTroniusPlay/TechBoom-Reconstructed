ServerEvents.recipes(event => {

    event.replaceInput({id:"railcraft:manual_rolling_machine"},
        "minecraft:crafting_table",
        "gtceu:bronze_gearbox"
    )
    event.replaceInput({id:"railcraft:manual_rolling_machine"},
        "thermal:bronze_gear",
        "#forge:treated_wood"
    )

    event.remove({id: "railcraft:powered_rolling_machine"});
    event.shaped(
    Item.of('railcraft:powered_rolling_machine', 1),
    [
        'ACA',
        'MDM',
        'ARA'
    ],
    {
        A: '#forge:plates/steel',
        C: ['forestry:hardened_machine','thermal:machine_frame'],
        D: 'railcraft:manual_rolling_machine',
        M: 'railcraft:charge_motor',
        R: 'thermal:rf_coil'
    }
    )
    
})