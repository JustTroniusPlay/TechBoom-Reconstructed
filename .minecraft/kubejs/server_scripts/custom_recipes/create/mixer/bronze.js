ServerEvents.recipes(event => {

  event.recipes.create.mixing(
    Item.of('#forge:ingots/bronze', 4),
    [
       Item.of('#forge:ingots/copper', 3),
       '#forge:ingots/tin'
    ]
  ).heated()
})