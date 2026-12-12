// Hilltop cocktails shown on /drinks (no prices, per owner).
// `signature` = year-round house cocktails (from the Drink Book).
// `seasonal`  = the current seasonal list. To change seasons, update `title`, `note` and `items`.

export const signature = [
  { name: 'Fig Berry Cosmo', description: 'Figenza vodka, Chambord, lime, cranberry' },
  { name: 'Empress French 75', description: 'Empress Indigo gin, fresh lemon, simple syrup, prosecco' },
  { name: 'Habanero Sunrise Margarita', description: 'Espolòn, Combier, fresh lime, agave, blood orange, habanero' },
  { name: 'Tito’s Strawberry Lemonade', description: 'Tito’s vodka, lemonade, house strawberry purée' },
  { name: 'Double Espresso Martini', description: 'Vanilla vodka, fresh-brewed espresso, Kahlúa. Irish cream on request' },
  { name: 'Albanian Hot & Dirty', description: 'Grey Goose, hot cherry pepper juice, olive juice, blue cheese–stuffed olives' },
  { name: 'The Rum Runner', description: 'Bacardi, pineapple juice, orange juice, fresh lime juice, grenadine' },
  { name: 'The Hilltop Nightcap', description: 'A Maker’s Mark Old Fashioned: simple syrup, bitters, orange peel' },
  { name: 'Passion Star Martini', description: 'Vanilla vodka, passion fruit liqueur and purée, lime, prosecco float' },
  { name: 'Aperol Spritz', description: 'Aperol, prosecco, club soda' },
];

export const houseClassics = ['Cosmopolitan', 'Margarita', 'Moscow Mule'];

export const seasonal = {
  title: 'Holiday Pours',
  note: 'Available for a limited time.',
  items: [
    { name: 'White Christmas Margarita', description: 'Espolòn, lime juice, Cointreau, white cranberry juice and coconut purée' },
    { name: 'Sugar Cookie Martini', description: 'Absolut Vanilia, Baileys, amaretto and cream' },
    { name: 'Jack Frost', description: 'Bacardi rum, pineapple juice, coconut purée, blue curaçao and lime juice' },
    { name: 'Winter Bourbon Smash', description: 'Maker’s Mark bourbon, cranberry, fresh lemon, syrup and a splash of club soda' },
    { name: 'Peppermint Espresso Martini', description: 'Vodka, fresh espresso, coffee liqueur and a hint of peppermint' },
    { name: 'Santa Spritz', description: 'Deep Eddy Cranberry vodka, prosecco, pomegranate juice and a splash of club soda' },
  ],
};
