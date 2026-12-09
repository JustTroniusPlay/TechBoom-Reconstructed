ServerEvents.recipes(event => {

    event.recipes.create.mixing(
        Item.of('#forge:ingots/invar', 3),
        [
        Item.of('#forge:ingots/iron', 2),
        '#forge:ingots/nickel'
        ]
    ).heated()

})