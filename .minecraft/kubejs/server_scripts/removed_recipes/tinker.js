ServerEvents.recipes(event => {

    let tinker_rec_ids = [
        "gm_construct:smeltery/casting/metal/malachite/block",
        "tconstruct:common/materials/cobalt_ingot_blasting",
        //"tconstruct:smeltery/casts/gold/wires",
        //"tconstruct:smeltery/casts/gold/rods",
        //"tconstruct:smeltery/casts/gold/plates",
        //"tconstruct:smeltery/casts/gold/gears"
    ]

    tinker_rec_ids.forEach(ids => {
        event.remove({id: ids});
    })
    

})