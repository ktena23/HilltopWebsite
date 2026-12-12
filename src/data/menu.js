// Hilltop food menu shown on /menu.
// Each item: name, price, description, and optional tags:
//   'gf'       = gluten-free (shows a GF mark)
//   'advisory' = served raw / cooked to order (shows * and links to the consumer advisory)
// Keep this in step with public/menus/hilltop-food-menu.pdf when prices change.
export const menu = [
  {
    "name": "Starters",
    "id": "starters",
    "items": [
      {
        "name": "Traditional Wings",
        "price": "8 for $12 · 12 for $16 · 16 for $20",
        "description": "Breaded and deep-fried chicken wings served with your choice of sauce or dry rub."
      },
      {
        "name": "Fried Calamari",
        "price": "$15",
        "description": "Fried calamari and banana peppers, served with marinara sauce."
      },
      {
        "name": "Zuppa Di Mussels",
        "price": "$18",
        "description": "Fresh mussels simmered with chorizo sausage, garlic, and herbs in a light tomato cream sauce. Served with crostini."
      },
      {
        "name": "Hot Lips",
        "price": "$15",
        "description": "Bite-sized fried chicken strips tossed in buffalo mild sauce."
      },
      {
        "name": "Shrimp Cocktail",
        "price": "$17",
        "description": "Chilled jumbo shrimp served with cocktail sauce.",
        "tags": [
          "gf"
        ]
      },
      {
        "name": "Fried Mozzarella",
        "price": "$14",
        "description": "Crispy, golden fried mozzarella served with house-made marinara sauce."
      },
      {
        "name": "Potato Boats",
        "price": "$14",
        "description": "Crispy potato halves loaded with melted cheddar cheese and fresh broccoli. Add bacon +$1.50."
      },
      {
        "name": "Eggplant Rollatini",
        "price": "$14",
        "description": "Breaded eggplant stuffed with ricotta cheese and seasoning, topped with marinara, parmesan, and mozzarella."
      },
      {
        "name": "Bang Bang Shrimp",
        "price": "$16",
        "description": "Crispy golden shrimp tossed in creamy sweet chili sauce, served over greens."
      }
    ]
  },
  {
    "name": "Salads",
    "id": "salads",
    "items": [
      {
        "name": "Southwest",
        "price": "$18",
        "description": "Cajun grilled chicken, mixed greens, tomatoes, onions, avocado, bacon, red peppers, corn, and black bean salsa. Chipotle ranch dressing.",
        "tags": [
          "gf"
        ]
      },
      {
        "name": "Red Fox",
        "price": "$16",
        "description": "Mixed greens, yams, feta, butternut squash, couscous, apples, cranberries. Apple cider vinaigrette."
      },
      {
        "name": "Caesar",
        "price": "$12",
        "description": "Romaine lettuce, parmesan cheese, and croutons."
      },
      {
        "name": "Italian Harvest",
        "price": "$18",
        "description": "Field greens, ham, salami, pepperoni, roasted peppers, burrata, tomatoes, and cucumbers. House Italian dressing."
      },
      {
        "name": "Asian Tuna",
        "price": "$22",
        "description": "Mixed greens, sesame-crusted ahi tuna, cucumbers, tomatoes, mandarin oranges, red onion, and green apples. Asian sesame dressing.",
        "tags": [
          "advisory"
        ]
      },
      {
        "name": "Hilltop",
        "price": "$19",
        "description": "Mixed greens, grilled chicken, walnuts, apples, cucumbers, tomatoes, feta, and Kalamata olives. Balsamic vinaigrette.",
        "tags": [
          "gf"
        ]
      },
      {
        "name": "Chicken Fajita Salad",
        "price": "$19",
        "description": "Romaine wedge with fajita-seasoned grilled chicken, onions, peppers, avocado, and cheddar jack. Chipotle ranch."
      }
    ]
  },
  {
    "name": "Handhelds",
    "id": "handhelds",
    "items": [
      {
        "name": "Turkey Avocado Wrap",
        "price": "$19",
        "description": "Turkey, avocado, bacon, lettuce, tomatoes, American cheese, and ranch dressing."
      },
      {
        "name": "Chicken Caesar Wrap",
        "price": "$18",
        "description": "Romaine, Cajun grilled chicken, Caesar dressing, and parmesan."
      },
      {
        "name": "Buffalo Crispy Chicken Wrap",
        "price": "$18",
        "description": "Blue cheese dressing, tomatoes, lettuce, and cheddar cheese."
      },
      {
        "name": "Cheeseburger",
        "price": "$16",
        "description": "Lettuce, tomato, and American cheese.",
        "tags": [
          "advisory"
        ]
      },
      {
        "name": "Smash Burger",
        "price": "$18",
        "description": "Cheddar jack cheese, bacon, pickles, and grilled onions.",
        "tags": [
          "advisory"
        ]
      },
      {
        "name": "Cowboy Burger",
        "price": "$18",
        "description": "BBQ sauce, bacon, onion ring, and cheddar cheese."
      },
      {
        "name": "California Burger",
        "price": "$18",
        "description": "Roasted poblano and black bean burger, avocado, lettuce, tomato, and jack cheese."
      },
      {
        "name": "Chipotle Crispy Chicken Sandwich",
        "price": "$18",
        "description": "Crispy chicken cutlet, cheddar and jack cheese, lettuce, tomato, and chipotle ranch aioli."
      },
      {
        "name": "Chicken Quesadilla",
        "price": "$20",
        "description": "Tomatoes, cheddar cheese, olives, onions, and jalapeños. Sour cream and salsa; no additional sides."
      },
      {
        "name": "Gyro",
        "price": "$20",
        "description": "Seasoned beef or chicken, lettuce, tomato, onion, and tzatziki in warm pita. Served with Greek salad."
      },
      {
        "name": "Baja Fish Tacos",
        "price": "$19",
        "description": "Two soft tortillas with deep-fried fish, pineapple pico, and boom boom sauce. Served with fries."
      }
    ]
  },
  {
    "name": "House Specials",
    "id": "house-specials",
    "items": [
      {
        "name": "Blackened Chicken",
        "price": "$17 lunch · $23 dinner",
        "description": "Onions, roasted peppers, spinach, Cajun Alfredo sauce, and fettuccine."
      },
      {
        "name": "Chicken Française",
        "price": "$17 lunch · $23 dinner",
        "description": "Egg-battered chicken sautéed in lemon butter and wine sauce, served with capellini."
      },
      {
        "name": "Chicken Parmesan",
        "price": "$16 lunch · $23 dinner",
        "description": "Chicken topped with marinara and mozzarella. Served with bucatini."
      },
      {
        "name": "Eggplant Parmesan",
        "price": "$16 lunch · $22 dinner",
        "description": "Eggplant topped with marinara and mozzarella. Served with bucatini."
      },
      {
        "name": "Veal Parmesan",
        "price": "$29",
        "description": "Veal topped with marinara and mozzarella. Served with bucatini."
      },
      {
        "name": "Breaded Pork Cutlet Alla Vodka",
        "price": "$26",
        "description": "Crispy breaded pork cutlet, parm style, with fettuccine in creamy vodka sauce."
      },
      {
        "name": "Pasta Mediterranean",
        "price": "$15 lunch · $21 dinner",
        "description": "Capellini in red sauce with tomatoes, spinach, Kalamata olives, garlic, and herbs. Feta."
      },
      {
        "name": "House Scampi — Chicken",
        "price": "$17 lunch · $23 dinner",
        "description": "Sautéed chicken, capellini, cherry tomatoes, lemon, capers, garlic, and Chardonnay butter sauce."
      },
      {
        "name": "House Scampi — Shrimp",
        "price": "$18 lunch · $26 dinner",
        "description": "Shrimp, capellini, cherry tomatoes, lemon, capers, garlic, and Chardonnay butter sauce."
      }
    ]
  },
  {
    "name": "Chopping Block",
    "id": "chopping-block",
    "items": [
      {
        "name": "12 oz New York Strip",
        "price": "$37",
        "description": "Garlic butter and choice of side.",
        "tags": [
          "gf",
          "advisory"
        ]
      },
      {
        "name": "Peach Brandy Pork Chops",
        "price": "$26",
        "description": "Pork chops with peach brandy sauce, roasted potatoes, and crispy onions."
      },
      {
        "name": "Sirloin Steak Tips",
        "price": "$29",
        "description": "Marinated tenderloin tips, portobello mushrooms, asparagus, roasted red peppers, balsamic demi-glace, garlic mashed potatoes."
      },
      {
        "name": "Short Rib Ragu",
        "price": "$29",
        "description": "Slow-braised short rib, vegetables, herbs, red wine, pappardelle, and parmesan."
      },
      {
        "name": "Drunken Delmonico",
        "price": "$37",
        "description": "Grilled Delmonico steak, bell peppers, mushrooms, onions, burgundy demi-glace, and mashed potatoes.",
        "tags": [
          "advisory"
        ]
      }
    ]
  },
  {
    "name": "From the Sea",
    "id": "from-the-sea",
    "items": [
      {
        "name": "Seafood Creole",
        "price": "$33",
        "description": "Shrimp, mussels, and scallops simmered with rice in Creole tomato sauce."
      },
      {
        "name": "Stuffed Sole",
        "price": "$19 lunch · $25 dinner",
        "description": "Seafood-stuffed sole baked in creamy lemon sauce with roasted potatoes."
      },
      {
        "name": "Fish and Chips",
        "price": "$17 lunch · $24 dinner",
        "description": "Beer-battered cod, French fries, and coleslaw; no additional sides."
      },
      {
        "name": "Mediterranean Scrod",
        "price": "$27",
        "description": "Pan-seared scrod, tomatoes, olives, capers, lemon, herbs, and rice."
      },
      {
        "name": "Scallops Risotto",
        "price": "$36",
        "description": "Pan-seared scallops, bacon, asparagus, peas, and creamy lemon parmesan risotto."
      }
    ]
  },
  {
    "name": "Pizza",
    "id": "pizza",
    "items": [
      {
        "name": "Margherita",
        "price": "$18",
        "description": "Garden tomatoes, fresh mozzarella, EVOO, garlic, and basil."
      },
      {
        "name": "Chicken Bacon Ranch",
        "price": "$19",
        "description": "Crispy chicken, bacon, and mozzarella over a ranch base."
      },
      {
        "name": "Spinach and Ricotta",
        "price": "$18",
        "description": "Spinach, garlic, EVOO, ricotta, mozzarella, basil, and spicy honey."
      },
      {
        "name": "Hungry Tiger",
        "price": "$19",
        "description": "Hamburger, sausage, bacon, mozzarella, and pepperoni."
      },
      {
        "name": "Spicy Chicken",
        "price": "$19",
        "description": "Crispy chicken, mild buffalo sauce, mozzarella, and blue cheese drizzle."
      },
      {
        "name": "Red Bliss",
        "price": "$18",
        "description": "Bacon, cheddar, potatoes, broccoli, and sour cream."
      },
      {
        "name": "Cheese",
        "price": "$16",
        "description": "Tomato sauce and mozzarella."
      },
      {
        "name": "Peach Burrata",
        "price": "$19",
        "description": "EVOO, peaches, prosciutto, burrata, parmesan, arugula, and balsamic drizzle."
      }
    ]
  },
  {
    "name": "Sides",
    "id": "sides",
    "items": [
      {
        "name": "Coleslaw",
        "price": "$5",
        "description": ""
      },
      {
        "name": "Rice Pilaf",
        "price": "$6",
        "description": ""
      },
      {
        "name": "Seasonal Vegetables",
        "price": "$6",
        "description": ""
      },
      {
        "name": "Side Salad",
        "price": "$5",
        "description": ""
      },
      {
        "name": "Side Caesar",
        "price": "$6",
        "description": ""
      },
      {
        "name": "Garlic Mashed Potatoes",
        "price": "$6",
        "description": ""
      },
      {
        "name": "Oven Roasted Potatoes",
        "price": "$6",
        "description": ""
      },
      {
        "name": "French Fries",
        "price": "$5",
        "description": ""
      },
      {
        "name": "Mac and Cheese",
        "price": "$6",
        "description": ""
      }
    ]
  }
];
