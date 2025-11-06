import type { CreateMenuFormValues } from "@/schemas/CreateMenuSchema";

export const menuTemplates: CreateMenuFormValues[] = [
  /**
   * 1) CLASSIC — timeless bistro with a modern palette
   */
  {
    id: "classic",
    menuName: "Classic Dining Menu",
    description:
      "A timeless selection of beloved bistro dishes, prepared with care and served in a warm, modern setting.",
    restaurantName: "The Heritage Table",
    tagLine: "Where Tradition Meets Taste",
    sections: [
      {
        sectionName: "Starters",
        items: [
          {
            itemName: "French Onion Soup",
            itemDescription:
              "Caramelized onions simmered in rich beef broth, topped with a toasted baguette and melted Gruyère.",
            itemPrice: 7.5,
            itemImage: "/images/classic/french-onion-soup.jpg",
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Classic Caesar",
            itemDescription:
              "Romaine, shaved parmesan, toasted croutons, and creamy anchovy-garlic dressing.",
            itemPrice: 7,
            itemImage: "/images/classic/caesar-salad.jpg",
            itemFeatured: false,
            itemPrepTime: "8 mins",
            itemRating: 4.6,
            hasSize: false,
          },
          {
            itemName: "Crispy Calamari",
            itemDescription:
              "Lightly breaded rings with lemon, parsley, and roasted garlic aioli.",
            itemPrice: 10.5,
            itemImage: "/images/classic/calamari.jpg",
            itemFeatured: false,
            itemPrepTime: "9 mins",
            itemRating: 4.5,
            hasSize: false,
          },
          {
            itemName: "Crab Cakes",
            itemDescription:
              "Pan-seared lump crab with herb remoulade and microgreens.",
            itemPrice: 12.5,
            itemImage: "/images/classic/crab-cakes.jpg",
            itemFeatured: false,
            itemPrepTime: "11 mins",
            itemRating: 4.7,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Salads & Soups",
        items: [
          {
            itemName: "Beet & Goat Cheese Salad",
            itemDescription:
              "Roasted beets, arugula, candied walnuts, creamy chèvre, and citrus vinaigrette.",
            itemPrice: 9.5,
            itemImage: "/images/classic/beet-goat-cheese.jpg",
            itemFeatured: true,
            itemPrepTime: "7 mins",
            itemRating: 4.7,
            hasSize: false,
          },
          {
            itemName: "Hearty Tomato Basil Soup",
            itemDescription:
              "Slow-simmered tomatoes, basil, and cream, served with herb oil.",
            itemPrice: 6,
            itemImage: "/images/classic/tomato-basil-soup.jpg",
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.4,
            hasSize: false,
          },
          {
            itemName: "New England Clam Chowder",
            itemDescription:
              "Creamy chowder with clams, potatoes, celery, and smoked bacon.",
            itemPrice: 8.5,
            itemImage: "/images/classic/clam-chowder.jpg",
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.6,
            hasSize: false,
          },
          {
            itemName: "House Garden Salad",
            itemDescription:
              "Mixed greens, cucumber, cherry tomatoes, pickled onions, and lemon-herb dressing.",
            itemPrice: 6.5,
            itemImage: "/images/classic/house-salad.jpg",
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.3,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Main Courses",
        items: [
          {
            itemName: "Grilled Ribeye (12oz)",
            itemDescription:
              "Hand-cut ribeye, thyme butter, garlic mashed potatoes, and charred broccolini.",
            itemPrice: 26,
            itemImage: "/images/classic/ribeye.jpg",
            itemFeatured: true,
            itemPrepTime: "25 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Chicken Parmesan",
            itemDescription:
              "Crispy cutlet, mozzarella, marinara, and spaghetti al pomodoro.",
            itemPrice: 17,
            itemImage: "/images/classic/chicken-parmesan.jpg",
            itemFeatured: false,
            itemPrepTime: "22 mins",
            itemRating: 4.7,
            hasSize: false,
          },
          {
            itemName: "Pan-Seared Salmon",
            itemDescription:
              "Atlantic salmon with lemon beurre blanc, wild rice pilaf, and asparagus.",
            itemPrice: 21,
            itemImage: "/images/classic/salmon.jpg",
            itemFeatured: false,
            itemPrepTime: "20 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Wild Mushroom Risotto",
            itemDescription:
              "Arborio rice, porcini and cremini mushrooms, parmesan, truffle oil.",
            itemPrice: 16,
            itemImage: "/images/classic/mushroom-risotto.jpg",
            itemFeatured: false,
            itemPrepTime: "24 mins",
            itemRating: 4.6,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Sides",
        items: [
          {
            itemName: "Truffle Fries",
            itemDescription:
              "Shoestring fries, truffle oil, parmesan, and chives.",
            itemPrice: 5.5,
            itemImage: "/images/classic/truffle-fries.jpg",
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.5,
            hasSize: false,
          },
          {
            itemName: "Garlic Mashed Potatoes",
            itemDescription:
              "Creamy potatoes whipped with roasted garlic and butter.",
            itemPrice: 5,
            itemImage: "/images/classic/garlic-mash.jpg",
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.4,
            hasSize: false,
          },
          {
            itemName: "Grilled Asparagus",
            itemDescription:
              "Charred asparagus spears with lemon zest and sea salt.",
            itemPrice: 6,
            itemImage: "/images/classic/asparagus.jpg",
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.3,
            hasSize: false,
          },
          {
            itemName: "Buttered Corn",
            itemDescription: "Sweet corn kernels tossed with butter and herbs.",
            itemPrice: 4,
            itemImage: "/images/classic/corn.jpg",
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.2,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "New York Cheesecake",
            itemDescription:
              "Velvety cheesecake on graham crust with berry compote.",
            itemPrice: 7,
            itemImage: "/images/classic/cheesecake.jpg",
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Crème Brûlée",
            itemDescription:
              "Silky vanilla custard with caramelized sugar crust.",
            itemPrice: 7.5,
            itemImage: "/images/classic/creme-brulee.jpg",
            itemFeatured: true,
            itemPrepTime: "8 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Chocolate Lava Cake",
            itemDescription:
              "Warm chocolate cake with molten center, vanilla ice cream.",
            itemPrice: 8,
            itemImage: "/images/classic/lava-cake.jpg",
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Tiramisu",
            itemDescription:
              "Espresso-soaked ladyfingers layered with mascarpone cream.",
            itemPrice: 7.5,
            itemImage: "/images/classic/tiramisu.jpg",
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.7,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#7c3e1d", // warm copper
      secondaryColor: "#1f2937", // slate-800 for contrast
      accentColor: "#fde68a", // amber-200 highlight
      textColor: "#111827", // neutral-900
      backgroundColor: "#fff7ed", // warm off-white
      sectionSpacing: 14,
      itemSpacing: 8,
      menuRounded: 12,
      boxRounded: 8,
      imageRounded: 6,
      // font families/sizes/weights omitted (optional enums) to avoid schema mismatch
    },
  },

  /**
   * 2) GRID — modern casual eatery in a clean card grid
   */
  {
    id: "grid",
    menuName: "Urban Grid Menu",
    description:
      "Fresh, fast, and colorful — a modern collection of bowls, sandwiches, and smoothies presented in a clean grid.",
    restaurantName: "Urban Eats",
    tagLine: "Fresh Flavors, Modern Style",
    sections: [
      {
        sectionName: "Chef’s Specials",
        items: [
          {
            itemName: "Avocado Sourdough Toast",
            itemDescription:
              "Smashed avocado, cherry tomatoes, chili flakes, and feta on grilled sourdough.",
            itemPrice: 9,
            itemImage: "/images/grid/avocado-toast.jpg",
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.7,
            hasSize: false,
          },
          {
            itemName: "Buddha Bowl",
            itemDescription:
              "Roasted sweet potato, chickpeas, quinoa, pickled cabbage, greens, and tahini-lime dressing.",
            itemPrice: 12,
            itemImage: "/images/grid/buddha-bowl.jpg",
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Spicy Tuna Poke",
            itemDescription:
              "Sashimi-grade tuna, cucumber, edamame, scallions, and sriracha mayo over sushi rice.",
            itemPrice: 14,
            itemImage: "/images/grid/spicy-tuna-poke.jpg",
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
            hasSize: false,
          },
          {
            itemName: "Shakshuka Skillet",
            itemDescription:
              "Poached eggs in spiced tomato-pepper sauce with herbed yogurt and warm bread.",
            itemPrice: 11,
            itemImage: "/images/grid/shakshuka.jpg",
            itemFeatured: false,
            itemPrepTime: "9 mins",
            itemRating: 4.5,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Bowls & Salads",
        items: [
          {
            itemName: "Quinoa Power Bowl",
            itemDescription:
              "Tri-color quinoa, roasted broccoli, avocado, pumpkin seeds, and lemon vinaigrette.",
            itemPrice: 10.5,
            itemImage: "/images/grid/quinoa-power-bowl.jpg",
            itemFeatured: false,
            itemPrepTime: "11 mins",
            itemRating: 4.5,
            hasSize: false,
          },
          {
            itemName: "Kale Caesar",
            itemDescription:
              "Shredded kale, parmesan, crunchy chickpeas, and yogurt-Caesar dressing.",
            itemPrice: 9.5,
            itemImage: "/images/grid/kale-caesar.jpg",
            itemFeatured: false,
            itemPrepTime: "7 mins",
            itemRating: 4.4,
            hasSize: false,
          },
          {
            itemName: "Mediterranean Grain Bowl",
            itemDescription:
              "Farro, olives, cucumber, tomatoes, hummus, and herb dressing.",
            itemPrice: 12.5,
            itemImage: "/images/grid/mediterranean-bowl.jpg",
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.7,
            hasSize: false,
          },
          {
            itemName: "Thai Peanut Noodles",
            itemDescription:
              "Rice noodles, shredded veggies, cilantro, peanuts, and spicy peanut sauce.",
            itemPrice: 11.5,
            itemImage: "/images/grid/thai-peanut-noodles.jpg",
            itemFeatured: false,
            itemPrepTime: "13 mins",
            itemRating: 4.5,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Sandwiches & Wraps",
        items: [
          {
            itemName: "Grilled Chicken Club",
            itemDescription:
              "Citrus-marinated chicken, turkey bacon, avocado, lettuce, and tomato on ciabatta.",
            itemPrice: 12,
            itemImage: "/images/grid/chicken-club.jpg",
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
            hasSize: false,
          },
          {
            itemName: "Falafel Wrap",
            itemDescription:
              "Herb falafel, pickled onions, tomato, cucumber, tahini, and greens in a warm wrap.",
            itemPrice: 10,
            itemImage: "/images/grid/falafel-wrap.jpg",
            itemFeatured: false,
            itemPrepTime: "9 mins",
            itemRating: 4.5,
            hasSize: false,
          },
          {
            itemName: "Turkey Avocado Panini",
            itemDescription:
              "Roasted turkey, avocado, provolone, and pesto pressed on focaccia.",
            itemPrice: 11.5,
            itemImage: "/images/grid/turkey-avocado-panini.jpg",
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
            hasSize: false,
          },
          {
            itemName: "Veggie Hummus Sandwich",
            itemDescription:
              "Roasted peppers, zucchini, arugula, and hummus on multigrain.",
            itemPrice: 9,
            itemImage: "/images/grid/veggie-hummus.jpg",
            itemFeatured: false,
            itemPrepTime: "8 mins",
            itemRating: 4.3,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Smoothies & Juices",
        items: [
          {
            itemName: "Berry Blast Smoothie",
            itemDescription:
              "Strawberry, blueberry, banana, and oat milk — no added sugar.",
            itemImage: "/images/grid/berry-blast.jpg",
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 5.5 },
              { size: "Large", price: 6.5 },
            ],
          },
          {
            itemName: "Green Detox Smoothie",
            itemDescription:
              "Spinach, mango, pineapple, ginger, and coconut water.",
            itemImage: "/images/grid/green-detox.jpg",
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.6,
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 5.5 },
              { size: "Large", price: 6.5 },
            ],
          },
          {
            itemName: "Mango Lassi",
            itemDescription:
              "Ripe mango blended with yogurt, a touch of cardamom, and honey.",
            itemImage: "/images/grid/mango-lassi.jpg",
            itemFeatured: false,
            itemPrepTime: "3 mins",
            itemRating: 4.8,
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 5 },
              { size: "Large", price: 6 },
            ],
          },
          {
            itemName: "Cold-Pressed Orange Juice",
            itemDescription:
              "Freshly pressed oranges — bright and naturally sweet.",
            itemImage: "/images/grid/orange-juice.jpg",
            itemFeatured: false,
            itemPrepTime: "3 mins",
            itemRating: 4.5,
            hasSize: true,
            itemSizes: [
              { size: "12 oz", price: 4.5 },
              { size: "16 oz", price: 5.5 },
            ],
          },
        ],
      },
      {
        sectionName: "Sides & Extras",
        items: [
          {
            itemName: "Sweet Potato Fries",
            itemDescription:
              "Crispy, lightly seasoned, served with chili-lime mayo.",
            itemPrice: 5,
            itemImage: "/images/grid/sweet-potato-fries.jpg",
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.4,
            hasSize: false,
          },
          {
            itemName: "Side Salad",
            itemDescription:
              "Mixed greens, cucumber, tomato, carrots, and vinaigrette.",
            itemPrice: 4.5,
            itemImage: "/images/grid/side-salad.jpg",
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.2,
            hasSize: false,
          },
          {
            itemName: "Hummus & Pita",
            itemDescription: "Creamy hummus with warm, grilled pita triangles.",
            itemPrice: 5.5,
            itemImage: "/images/grid/hummus-pita.jpg",
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.5,
            hasSize: false,
          },
          {
            itemName: "Add a Fried Egg",
            itemDescription: "Perfectly cooked sunny-side-up.",
            itemPrice: 2,
            itemImage: "/images/grid/fried-egg.jpg",
            itemFeatured: false,
            itemPrepTime: "3 mins",
            itemRating: 4.3,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#0ea5e9", // sky-500
      secondaryColor: "#0f172a", // slate-900
      accentColor: "#e0f2fe", // sky-100
      textColor: "#0b1220", // deep slate
      backgroundColor: "#ffffff", // clean white
      sectionSpacing: 16,
      itemSpacing: 10,
      menuRounded: 16,
      boxRounded: 12,
      imageRounded: 10,
      // optional font enums omitted
    },
  },

  {
    id: "photo",
    menuName: "Signature Plates with Photography",
    description:
      "Our chef-curated dishes paired with mouth-watering visuals to inspire your appetite.",
    restaurantName: "Vista Gourmet",
    tagLine: "See It. Crave It. Taste It.",
    sections: [
      {
        sectionName: "Breakfast Specials",
        items: [
          {
            itemName: "Avocado Toast Deluxe",
            itemDescription:
              "Sourdough bread topped with smashed avocado, poached egg, cherry tomatoes, and microgreens.",
            itemPrice: 8.5,
            itemImage: "/images/avocado-toast.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Berry Pancake Stack",
            itemDescription:
              "Fluffy pancakes layered with fresh strawberries, blueberries, and whipped cream.",
            itemPrice: 9.0,
            itemImage: "/images/berry-pancakes.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Smoked Salmon Bagel",
            itemDescription:
              "Toasted bagel with cream cheese, smoked salmon, red onion, and capers.",
            itemPrice: 10.0,
            itemImage: "/images/salmon-bagel.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "7 mins",
            itemRating: 4.7,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Signature Burgers",
        items: [
          {
            itemName: "Truffle Burger",
            itemDescription:
              "Beef patty with truffle aioli, arugula, caramelized onions, and aged cheddar on a brioche bun.",
            itemPrice: 14.0,
            itemImage: "/images/truffle-burger.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "15 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Classic Cheeseburger",
            itemDescription:
              "Juicy beef patty with cheddar, lettuce, tomato, pickles, and our house sauce.",
            itemPrice: 11.0,
            itemImage: "/images/classic-burger.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.7,
            hasSize: false,
          },
          {
            itemName: "Veggie Black Bean Burger",
            itemDescription:
              "Grilled black bean patty with avocado, lettuce, tomato, and spicy mayo.",
            itemPrice: 12.0,
            itemImage: "/images/veggie-burger.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "14 mins",
            itemRating: 4.6,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Chef’s Specials",
        items: [
          {
            itemName: "Lobster Risotto",
            itemDescription:
              "Creamy risotto with fresh lobster, Parmesan, and a hint of lemon zest.",
            itemPrice: 26.0,
            itemImage: "/images/lobster-risotto.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "28 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Duck Confit",
            itemDescription:
              "Slow-cooked duck leg served with roasted fingerling potatoes and orange glaze.",
            itemPrice: 24.0,
            itemImage: "/images/duck-confit.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "30 mins",
            itemRating: 4.8,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#c0392b",
      secondaryColor: "#e74c3c",
      accentColor: "#fdf2f0",
      textColor: "#2c3e50",
      backgroundColor: "#ffffff",
      sectionSpacing: 18,
      itemSpacing: 10,
      menuRounded: 12,
      boxRounded: 10,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-2xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-xl",
      sectionFontWeight: "font-bold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-bold",
    },
  },

  // 4. Minimalist Template
  {
    id: "minimalist",
    menuName: "Minimalist Gourmet",
    description:
      "Clean design, bold flavors. A curated list of refined dishes with nothing extra but taste.",
    restaurantName: "Pure Bites",
    tagLine: "Simplicity on a Plate",
    sections: [
      {
        sectionName: "Small Plates",
        items: [
          {
            itemName: "Bruschetta Trio",
            itemDescription:
              "Three variations: classic tomato-basil, mushroom truffle, and roasted pepper-goat cheese.",
            itemPrice: 8.0,
            itemImage: "/images/bruschetta-trio.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "8 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Edamame with Sea Salt",
            itemDescription:
              "Steamed edamame pods sprinkled with flaky sea salt.",
            itemPrice: 5.0,
            itemImage: "/images/edamame.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Main Courses",
        items: [
          {
            itemName: "Grilled Sea Bass",
            itemDescription:
              "Fresh sea bass with a light lemon butter sauce and seasonal vegetables.",
            itemPrice: 22.0,
            itemImage: "/images/sea-bass.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "20 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Miso Glazed Eggplant",
            itemDescription:
              "Charred eggplant with sweet miso glaze, sesame seeds, and scallions.",
            itemPrice: 14.0,
            itemImage: "/images/miso-eggplant.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "15 mins",
            itemRating: 4.8,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Matcha Panna Cotta",
            itemDescription:
              "Silky panna cotta infused with matcha green tea, served with fresh berries.",
            itemPrice: 7.0,
            itemImage: "/images/matcha-panna-cotta.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Dark Chocolate Sorbet",
            itemDescription:
              "Rich, dairy-free chocolate sorbet with cacao nibs.",
            itemPrice: 6.0,
            itemImage: "/images/dark-chocolate-sorbet.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#2d3436",
      secondaryColor: "#636e72",
      accentColor: "#f5f6fa",
      textColor: "#2d3436",
      backgroundColor: "#ffffff",
      sectionSpacing: 16,
      itemSpacing: 8,
      menuRounded: 0,
      boxRounded: 0,
      imageRounded: 0,
      mainFontFamily: "font-raleway",
      mainFontSize: "text-xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-lg",
      sectionFontWeight: "font-medium",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-light",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-light",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-medium",
    },
  },

  // 5. Elegant Template
  {
    id: "elegant",
    menuName: "Elegant Menu",
    description:
      "Decorative borders, upscale presentation, and refined flavors for an exquisite dining experience.",
    restaurantName: "Royal Feast",
    tagLine: "Dine in Elegance",
    sections: [
      {
        sectionName: "Chef's Picks",
        items: [
          {
            itemName: "Lobster Bisque",
            itemDescription:
              "Creamy soup made with fresh lobster, cognac, and a hint of tarragon.",
            itemPrice: 18.0,
            itemImage: "/images/lobster-bisque.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "20 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Beef Wellington",
            itemDescription:
              "Tender beef wrapped in puff pastry, served with mushroom duxelles and red wine reduction.",
            itemPrice: 28.0,
            itemImage: "/images/beef-wellington.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "35 mins",
            itemRating: 5.0,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Crème Brûlée",
            itemDescription:
              "Vanilla custard topped with caramelized sugar and fresh berries.",
            itemPrice: 9.0,
            itemImage: "/images/creme-brulee.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
            hasSize: false,
          },
          {
            itemName: "Chocolate Soufflé",
            itemDescription:
              "Light and airy chocolate soufflé served with raspberry coulis.",
            itemPrice: 10.0,
            itemImage: "/images/chocolate-souffle.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#854d0e",
      secondaryColor: "#422006",
      accentColor: "#fef3c7",
      textColor: "#78350f",
      backgroundColor: "#fffbeb",
      sectionSpacing: 15,
      itemSpacing: 10,
      menuRounded: 6,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-extrabold",
      sectionFontFamily: "font-merriweather",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-bold",
      itemFontFamily: "font-raleway",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-raleway",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-raleway",
      priceFontSize: "text-sm",
      priceFontWeight: "font-semibold",
    },
  },

  // 6. Cafe Template
  {
    id: "cafe",
    menuName: "Cafe Style Menu",
    description:
      "Casual and cozy café vibes with handcrafted beverages and comfort foods.",
    restaurantName: "Brew & Bite",
    tagLine: "Coffee, Comfort, and Conversations",
    sections: [
      {
        sectionName: "Coffee & Beverages",
        items: [
          {
            itemName: "Cappuccino",
            itemDescription:
              "Rich espresso with steamed milk and delicate foam art.",
            itemPrice: 4.0,
            itemImage: "/images/cappuccino.jpg",
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 4.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
            hasSize: true,
          },
          {
            itemName: "Cold Brew Latte",
            itemDescription:
              "Smooth cold brew coffee mixed with milk over ice.",
            itemPrice: 4.5,
            itemImage: "/images/cold-brew-latte.jpg",
            itemSizes: [
              { size: "Regular", price: 4.5 },
              { size: "Large", price: 5.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.6,
            hasSize: true,
          },
        ],
      },
      {
        sectionName: "Light Bites",
        items: [
          {
            itemName: "Avocado Toast",
            itemDescription:
              "Toasted sourdough with smashed avocado, cherry tomatoes, and microgreens.",
            itemPrice: 7.5,
            itemImage: "/images/avocado-toast.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "8 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Ham & Cheese Croissant",
            itemDescription:
              "Flaky croissant filled with smoked ham and Swiss cheese.",
            itemPrice: 6.5,
            itemImage: "/images/ham-cheese-croissant.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "7 mins",
            itemRating: 4.6,
            hasSize: false,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Chocolate Chip Cookie",
            itemDescription: "Soft-baked cookie loaded with chocolate chips.",
            itemPrice: 2.5,
            itemImage: "/images/chocolate-chip-cookie.jpg",
            itemSizes: [],
            itemFeatured: true,
            itemPrepTime: "3 mins",
            itemRating: 4.8,
            hasSize: false,
          },
          {
            itemName: "Blueberry Muffin",
            itemDescription: "Moist muffin bursting with fresh blueberries.",
            itemPrice: 3.0,
            itemImage: "/images/blueberry-muffin.jpg",
            itemSizes: [],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
            hasSize: false,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#2d2d2d",
      secondaryColor: "#f1c40f",
      accentColor: "#e0e0e0",
      textColor: "#e0e0e0",
      backgroundColor: "#2d2d2d",
      sectionSpacing: 10,
      itemSpacing: 8,
      menuRounded: 4,
      boxRounded: 4,
      imageRounded: 6,
      mainFontFamily: "font-dancing",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-semibold",
    },
  },

  // 7. Modern Tabs Menu - Full Professional Content
  {
    id: "tabs",
    menuName: "Modern Tabs Menu",
    description:
      "Easily navigate through curated sections with tabbed categories for a smooth browsing experience.",
    restaurantName: "Tabby Kitchen",
    tagLine: "Swipe Through Taste",
    sections: [
      {
        sectionName: "Vegan Delights",
        items: [
          {
            itemName: "Vegan Burger",
            itemDescription:
              "Grilled plant-based patty topped with lettuce, tomato, avocado, pickles, and vegan aioli on a whole-grain bun.",
            itemPrice: 12.0,
            itemImage: "/images/vegan-burger.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "15 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Quinoa & Veggie Bowl",
            itemDescription:
              "Roasted seasonal vegetables served over herbed quinoa with a lemon-tahini dressing.",
            itemPrice: 11.5,
            itemImage: "/images/quinoa-bowl.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Chickpea Shawarma Wrap",
            itemDescription:
              "Warm wrap filled with spiced chickpeas, fresh veggies, and garlic-tahini sauce.",
            itemPrice: 10.5,
            itemImage: "/images/chickpea-wrap.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.5,
          },
        ],
      },
      {
        sectionName: "Drinks",
        items: [
          {
            itemName: "Matcha Latte",
            itemDescription:
              "Premium matcha powder whisked into creamy steamed milk with a hint of vanilla.",
            itemPrice: 5.5,
            itemImage: "/images/matcha-latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 5.5 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Cold Brew Coffee",
            itemDescription:
              "Slow-brewed coffee served over ice for a smooth and refreshing taste.",
            itemPrice: 4.5,
            itemImage: "/images/cold-brew-coffee.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Iced Herbal Tea",
            itemDescription:
              "Refreshing blend of chamomile, mint, and hibiscus served chilled.",
            itemPrice: 4.0,
            itemImage: "/images/iced-herbal-tea.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "3 mins",
            itemRating: 4.5,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Vegan Chocolate Cake",
            itemDescription:
              "Decadent chocolate cake made with coconut milk and topped with vegan ganache.",
            itemPrice: 7.5,
            itemImage: "/images/vegan-chocolate-cake.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Fruit Tart",
            itemDescription:
              "Flaky pastry filled with custard and topped with seasonal fruits.",
            itemPrice: 6.5,
            itemImage: "/images/fruit-tart.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#0891b2",
      secondaryColor: "#164e63",
      accentColor: "#ecfeff",
      textColor: "#0e7490",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 6,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-merriweather",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-semibold",
    },
  },

  // 8. Magazine Style Menu - Full Professional Content
  {
    id: "magazine",
    menuName: "Magazine Style Menu",
    description:
      "Multi-column, editorial-style layout with featured items, high-quality images, and curated content for an upscale dining experience.",
    restaurantName: "Bistro Times",
    tagLine: "Your Daily Dose of Delicious",
    sections: [
      {
        sectionName: "Feature Articles",
        items: [
          {
            itemName: "Duck Confit",
            itemDescription:
              "Slow-cooked duck leg with golden crispy skin, served with roasted garlic potatoes and seasonal vegetables.",
            itemPrice: 21.0,
            itemImage: "/images/duck-confit.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "35 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Truffle Risotto",
            itemDescription:
              "Creamy arborio rice with wild mushrooms, finished with white truffle oil and parmesan shavings.",
            itemPrice: 19.5,
            itemImage: "/images/truffle-risotto.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "25 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Seared Salmon",
            itemDescription:
              "Pan-seared salmon filet served on a bed of quinoa salad with citrus vinaigrette.",
            itemPrice: 20.0,
            itemImage: "/images/seared-salmon.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "22 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Seasonal Specials",
        items: [
          {
            itemName: "Pumpkin Ravioli",
            itemDescription:
              "Handmade ravioli stuffed with roasted pumpkin puree, served with sage butter and toasted pine nuts.",
            itemPrice: 16.5,
            itemImage: "/images/pumpkin-ravioli.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "20 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Berry Tart",
            itemDescription:
              "Flaky pastry filled with vanilla custard and topped with seasonal berries and powdered sugar.",
            itemPrice: 8.5,
            itemImage: "/images/berry-tart.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Caramel Panna Cotta",
            itemDescription:
              "Smooth Italian cream dessert topped with caramel sauce and fresh berries.",
            itemPrice: 9.0,
            itemImage: "/images/caramel-panna-cotta.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#b91c1c",
      secondaryColor: "#7f1d1d",
      accentColor: "#fee2e2",
      textColor: "#450a0a",
      backgroundColor: "#f9f9f9",
      sectionSpacing: 14,
      itemSpacing: 12,
      menuRounded: 5,
      boxRounded: 5,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-extrabold",
      sectionFontFamily: "font-merriweather",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-bold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-semibold",
    },
  },
  // 9. Infographic Style Menu
  {
    id: "infographic",
    menuName: "Infographic Style Menu",
    description:
      "Visual-focused layout with icons and small info cards for quick scanning of meals and nutritional highlights.",
    restaurantName: "InfoBites",
    tagLine: "Where Food Meets Facts",
    sections: [
      {
        sectionName: "Power Meals",
        items: [
          {
            itemName: "Protein Bowl",
            itemDescription:
              "Grilled chicken, brown rice, mixed greens, roasted veggies, topped with avocado and sesame seeds.",
            itemPrice: 13.0,
            itemImage: "/images/protein-bowl.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Salmon Super Bowl",
            itemDescription:
              "Seared salmon with quinoa, kale, edamame, cherry tomatoes, and citrus dressing.",
            itemPrice: 15.5,
            itemImage: "/images/salmon-bowl.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "15 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Vegan Power Wrap",
            itemDescription:
              "Spinach wrap with hummus, roasted peppers, chickpeas, and fresh greens.",
            itemPrice: 11.5,
            itemImage: "/images/vegan-wrap.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
          },
        ],
      },
      {
        sectionName: "Smoothies & Juices",
        items: [
          {
            itemName: "Green Detox Smoothie",
            itemDescription:
              "Kale, spinach, green apple, cucumber, lemon, and ginger blended to perfection.",
            itemPrice: 6.5,
            itemImage: "/images/green-smoothie.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 6.5 },
              { size: "Large", price: 7.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Berry Blast Juice",
            itemDescription:
              "Mixed berries, orange, and a splash of coconut water.",
            itemPrice: 5.5,
            itemImage: "/images/berry-juice.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#059669",
      secondaryColor: "#065f46",
      accentColor: "#d1fae5",
      textColor: "#064e3b",
      backgroundColor: "#ecfdf5",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 6,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-raleway",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-inter",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-sm",
      priceFontWeight: "font-semibold",
    },
  },

  // 10. Price-Forward Menu
  {
    id: "price-forward",
    menuName: "Price-Forward Menu",
    description:
      "Highlighting prices boldly for fast decision-making, perfect for quick-service restaurants.",
    restaurantName: "Fast & Fresh",
    tagLine: "See the Price, Love the Bite",
    sections: [
      {
        sectionName: "Quick Meals",
        items: [
          {
            itemName: "Chicken Wrap",
            itemDescription:
              "Grilled chicken with lettuce, tomato, and mayo in a soft tortilla wrap.",
            itemPrice: 6.99,
            itemImage: "/images/chicken-wrap.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "7 mins",
            itemRating: 4.4,
          },
          {
            itemName: "Beef Sliders",
            itemDescription:
              "Mini beef patties with cheddar cheese, pickles, and special sauce.",
            itemPrice: 8.5,
            itemImage: "/images/beef-sliders.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Veggie Sandwich",
            itemDescription:
              "Freshly baked bread with hummus, cucumber, lettuce, tomato, and sprouts.",
            itemPrice: 5.5,
            itemImage: "/images/veggie-sandwich.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.5,
          },
        ],
      },
      {
        sectionName: "Snacks & Sides",
        items: [
          {
            itemName: "French Fries",
            itemDescription:
              "Golden crispy fries lightly seasoned with sea salt.",
            itemPrice: 3.5,
            itemImage: "/images/french-fries.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 4.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Onion Rings",
            itemDescription:
              "Crispy beer-battered onion rings served with tangy dip.",
            itemPrice: 4.5,
            itemImage: "/images/onion-rings.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "7 mins",
            itemRating: 4.5,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#d97706",
      secondaryColor: "#92400e",
      accentColor: "#fef3c7",
      textColor: "#78350f",
      backgroundColor: "#fffbeb",
      sectionSpacing: 10,
      itemSpacing: 8,
      menuRounded: 6,
      boxRounded: 6,
      imageRounded: 6,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 11. Fast-Food Classic Menu
  {
    id: "fastfood-classic",
    menuName: "Fast-Food Classic Menu",
    description:
      "Classic fast-food layout highlighting burgers, fries, pizzas, and combos for quick ordering.",
    restaurantName: "Burger Hub",
    tagLine: "Burgers, Fries & More",
    sections: [
      {
        sectionName: "Burgers",
        items: [
          {
            itemName: "Cheeseburger",
            itemDescription:
              "Juicy beef patty with cheddar cheese, lettuce, tomato, pickles, and special sauce.",
            itemPrice: 7.99,
            itemImage: "/images/cheeseburger.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Single", price: 7.99 },
              { size: "Double", price: 10.99 },
            ],
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Chicken Burger",
            itemDescription:
              "Crispy chicken fillet with lettuce, tomato, and mayo on a soft bun.",
            itemPrice: 6.99,
            itemImage: "/images/chicken-burger.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 6.99 },
              { size: "Large", price: 8.99 },
            ],
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Veggie Burger",
            itemDescription:
              "Grilled veggie patty with fresh greens, tomato, and vegan mayo.",
            itemPrice: 6.5,
            itemImage: "/images/veggie-burger.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.5,
          },
        ],
      },
      {
        sectionName: "Pizzas",
        items: [
          {
            itemName: "Margherita Pizza",
            itemDescription:
              "Classic pizza with tomato sauce, mozzarella cheese, and fresh basil.",
            itemPrice: 12.0,
            itemImage: "/images/margherita-pizza.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Medium", price: 12.0 },
              { size: "Large", price: 15.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "18 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Pepperoni Pizza",
            itemDescription:
              "Loaded with pepperoni, mozzarella, and tomato sauce.",
            itemPrice: 14.5,
            itemImage: "/images/pepperoni-pizza.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Medium", price: 14.5 },
              { size: "Large", price: 18.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "20 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Sides & Drinks",
        items: [
          {
            itemName: "French Fries",
            itemDescription: "Crispy golden fries with sea salt.",
            itemPrice: 3.5,
            itemImage: "/images/french-fries.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 4.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Soft Drinks",
            itemDescription: "Coke, Pepsi, or Sprite served chilled.",
            itemPrice: 2.0,
            itemImage: "/images/soft-drink.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 2.0 },
              { size: "Large", price: 3.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "2 mins",
            itemRating: 4.5,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#ef4444",
      secondaryColor: "#fbbf24",
      accentColor: "#fef3c7",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 6,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 12. Fast-Food Modern Menu
  {
    id: "fastfood-modern",
    menuName: "Fast-Food Modern Menu",
    description:
      "Bright, modern, and bold fast-food menu layout, perfect for pizzas, burgers, wraps, and quick bites.",
    restaurantName: "Snack Attack",
    tagLine: "Quick Bites, Big Flavor",
    sections: [
      {
        sectionName: "Burgers & Wraps",
        items: [
          {
            itemName: "Spicy Chicken Burger",
            itemDescription:
              "Crispy chicken patty with spicy mayo, lettuce, and pickles.",
            itemPrice: 7.5,
            itemImage: "/images/spicy-chicken-burger.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Single", price: 7.5 },
              { size: "Double", price: 9.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Beef & Cheese Wrap",
            itemDescription:
              "Flour tortilla filled with sliced beef, cheddar, lettuce, tomato, and special sauce.",
            itemPrice: 8.0,
            itemImage: "/images/beef-wrap.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
          },
        ],
      },
      {
        sectionName: "Pizzas",
        items: [
          {
            itemName: "BBQ Chicken Pizza",
            itemDescription:
              "Grilled chicken, BBQ sauce, red onions, and mozzarella on a thin crust.",
            itemPrice: 15.0,
            itemImage: "/images/bbq-chicken-pizza.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Medium", price: 15.0 },
              { size: "Large", price: 18.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "18 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Veggie Supreme Pizza",
            itemDescription:
              "Bell peppers, mushrooms, olives, onions, and mozzarella cheese on a tomato base.",
            itemPrice: 14.0,
            itemImage: "/images/veggie-supreme-pizza.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Medium", price: 14.0 },
              { size: "Large", price: 17.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "18 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Sides & Drinks",
        items: [
          {
            itemName: "Loaded Fries",
            itemDescription:
              "Fries topped with cheddar, bacon bits, and sour cream.",
            itemPrice: 5.5,
            itemImage: "/images/loaded-fries.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "7 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Milkshakes",
            itemDescription:
              "Vanilla, chocolate, or strawberry milkshakes served cold.",
            itemPrice: 4.5,
            itemImage: "/images/milkshake.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 4.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#f87171",
      secondaryColor: "#facc15",
      accentColor: "#fef3c7",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 10,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 13. Cozy Cafe Menu
  {
    id: "cafe-cozy",
    menuName: "Cozy Cafe Menu",
    description:
      "Warm and inviting cafe menu with coffee, teas, pastries, and breakfast delights.",
    restaurantName: "The Coffee Corner",
    tagLine: "Sip, Relax, Enjoy",
    sections: [
      {
        sectionName: "Coffee & Espresso",
        items: [
          {
            itemName: "Cappuccino",
            itemDescription:
              "Rich espresso topped with steamed milk and a frothy layer.",
            itemPrice: 4.5,
            itemImage: "/images/cappuccino.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.0 },
              { size: "Large", price: 5.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Latte",
            itemDescription:
              "Creamy latte with perfectly steamed milk and espresso.",
            itemPrice: 4.75,
            itemImage: "/images/latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 5.25 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Americano",
            itemDescription:
              "Espresso diluted with hot water for a smooth taste.",
            itemPrice: 3.5,
            itemImage: "/images/americano.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.5,
          },
        ],
      },
      {
        sectionName: "Pastries & Desserts",
        items: [
          {
            itemName: "Chocolate Croissant",
            itemDescription: "Flaky croissant filled with rich dark chocolate.",
            itemPrice: 3.75,
            itemImage: "/images/chocolate-croissant.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "8 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Blueberry Muffin",
            itemDescription:
              "Soft and fluffy muffin bursting with fresh blueberries.",
            itemPrice: 2.95,
            itemImage: "/images/blueberry-muffin.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.6,
          },
          {
            itemName: "Cheesecake Slice",
            itemDescription:
              "Creamy cheesecake with a graham cracker crust and strawberry topping.",
            itemPrice: 5.5,
            itemImage: "/images/cheesecake.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Teas & Cold Drinks",
        items: [
          {
            itemName: "Chai Latte",
            itemDescription:
              "Warm spiced tea latte with cinnamon and cardamom.",
            itemPrice: 4.25,
            itemImage: "/images/chai-latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.0 },
              { size: "Large", price: 4.75 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Iced Tea",
            itemDescription: "Refreshing black or green tea served chilled.",
            itemPrice: 3.5,
            itemImage: "/images/iced-tea.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 3.5 },
              { size: "Large", price: 4.25 },
            ],
            itemFeatured: true,
            itemPrepTime: "3 mins",
            itemRating: 4.5,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#d97706",
      secondaryColor: "#fcd34d",
      accentColor: "#fef3c7",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 6,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 14. Dessert Delight Menu
  {
    id: "dessert-delight",
    menuName: "Dessert Delight Menu",
    description:
      "Bright, colorful dessert menu featuring cakes, ice creams, and sweet treats.",
    restaurantName: "Sweet Tooth",
    tagLine: "Happiness Served Daily",
    sections: [
      {
        sectionName: "Cakes & Pastries",
        items: [
          {
            itemName: "Red Velvet Cake",
            itemDescription:
              "Moist red velvet layers with cream cheese frosting.",
            itemPrice: 6.5,
            itemImage: "/images/red-velvet-cake.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Chocolate Lava Cake",
            itemDescription:
              "Warm chocolate cake with a molten center served with ice cream.",
            itemPrice: 7.25,
            itemImage: "/images/chocolate-lava-cake.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "12 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Macarons",
            itemDescription:
              "Assorted delicate French macarons with various flavors.",
            itemPrice: 1.5,
            itemImage: "/images/macarons.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Ice Creams & Frozen Treats",
        items: [
          {
            itemName: "Chocolate Fudge Sundae",
            itemDescription:
              "Vanilla ice cream with hot fudge, whipped cream, and cherry on top.",
            itemPrice: 5.5,
            itemImage: "/images/chocolate-sundae.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 5.5 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Strawberry Gelato",
            itemDescription: "Fresh strawberry gelato with natural flavors.",
            itemPrice: 4.75,
            itemImage: "/images/strawberry-gelato.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
          },
        ],
      },
      {
        sectionName: "Beverages",
        items: [
          {
            itemName: "Hot Chocolate",
            itemDescription: "Creamy hot chocolate topped with whipped cream.",
            itemPrice: 3.75,
            itemImage: "/images/hot-chocolate.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.75 },
              { size: "Large", price: 4.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Milkshakes",
            itemDescription: "Chocolate, vanilla, or strawberry milkshakes.",
            itemPrice: 4.5,
            itemImage: "/images/milkshake-dessert.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Regular", price: 4.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.6,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#f472b6",
      secondaryColor: "#fcd34d",
      accentColor: "#fff7ed",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 15. Gourmet Bistro Menu
  {
    id: "gourmet-bistro",
    menuName: "Gourmet Bistro Menu",
    description:
      "Upscale bistro menu with refined dishes, wine pairings, and elegant plating.",
    restaurantName: "Le Gourmet",
    tagLine: "Fine Dining, Exceptional Taste",
    sections: [
      {
        sectionName: "Starters",
        items: [
          {
            itemName: "Foie Gras Terrine",
            itemDescription:
              "Rich foie gras served with brioche and fig compote.",
            itemPrice: 18.0,
            itemImage: "/images/foie-gras.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "15 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Truffle Mushroom Soup",
            itemDescription:
              "Creamy wild mushroom soup with a hint of truffle oil.",
            itemPrice: 12.5,
            itemImage: "/images/truffle-mushroom-soup.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "12 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Main Courses",
        items: [
          {
            itemName: "Beef Wellington",
            itemDescription:
              "Tender beef fillet wrapped in puff pastry with mushroom duxelles.",
            itemPrice: 32.0,
            itemImage: "/images/beef-wellington.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "40 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Seared Sea Bass",
            itemDescription:
              "Pan-seared sea bass with lemon butter sauce and seasonal vegetables.",
            itemPrice: 28.5,
            itemImage: "/images/seared-sea-bass.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "25 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Crème Brûlée",
            itemDescription:
              "Classic vanilla custard with a caramelized sugar crust.",
            itemPrice: 9.5,
            itemImage: "/images/creme-brulee.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "8 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Chocolate Soufflé",
            itemDescription:
              "Light and airy chocolate soufflé served with a scoop of vanilla ice cream.",
            itemPrice: 11.0,
            itemImage: "/images/chocolate-souffle.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "15 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#6b21a8",
      secondaryColor: "#a78bfa",
      accentColor: "#f5f3ff",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 14,
      itemSpacing: 12,
      menuRounded: 10,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 16. International Fusion Menu
  {
    id: "international-fusion",
    menuName: "International Fusion Menu",
    description:
      "Global flavors and fusion dishes inspired by cuisines from around the world.",
    restaurantName: "World Bites",
    tagLine: "Taste the World on a Plate",
    sections: [
      {
        sectionName: "Appetizers",
        items: [
          {
            itemName: "Sushi Platter",
            itemDescription:
              "Assorted fresh sushi rolls with pickled ginger and wasabi.",
            itemPrice: 22.0,
            itemImage: "/images/sushi-platter.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "15 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Mediterranean Mezze",
            itemDescription: "Hummus, baba ganoush, olives, and pita bread.",
            itemPrice: 14.5,
            itemImage: "/images/mediterranean-mezze.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "10 mins",
            itemRating: 4.6,
          },
        ],
      },
      {
        sectionName: "Main Courses",
        items: [
          {
            itemName: "Thai Green Curry",
            itemDescription:
              "Spicy coconut curry with chicken, vegetables, and jasmine rice.",
            itemPrice: 18.5,
            itemImage: "/images/thai-green-curry.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "20 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Italian Pasta Primavera",
            itemDescription:
              "Fresh pasta tossed with seasonal vegetables and light tomato sauce.",
            itemPrice: 16.0,
            itemImage: "/images/pasta-primavera.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "15 mins",
            itemRating: 4.6,
          },
        ],
      },
      {
        sectionName: "Desserts",
        items: [
          {
            itemName: "Tiramisu",
            itemDescription:
              "Classic Italian dessert with mascarpone cream and espresso-soaked ladyfingers.",
            itemPrice: 7.5,
            itemImage: "/images/tiramisu.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "10 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Mango Sticky Rice",
            itemDescription:
              "Traditional Thai dessert with sweet coconut sticky rice and ripe mango.",
            itemPrice: 6.5,
            itemImage: "/images/mango-sticky-rice.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "8 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#059669",
      secondaryColor: "#10b981",
      accentColor: "#d1fae5",
      textColor: "#1f2937",
      backgroundColor: "#ffffff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-playfair",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 17. Tropical Juice Bar
  {
    id: "tropical-juice",
    menuName: "Tropical Juice Bar",
    description:
      "Refreshing tropical juices made from fresh fruits, perfect for a hot day.",
    restaurantName: "Sunny Sips",
    tagLine: "Taste the Tropics",
    sections: [
      {
        sectionName: "Fresh Juices",
        items: [
          {
            itemName: "Mango Madness",
            itemDescription:
              "Sweet and ripe mango blended with a hint of lime.",
            itemPrice: 5.5,
            itemImage: "/images/mango-madness.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Pineapple Punch",
            itemDescription:
              "Fresh pineapple juice with mint leaves for a zesty twist.",
            itemPrice: 5.0,
            itemImage: "/images/pineapple-punch.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.0 },
              { size: "Large", price: 6.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Watermelon Wonder",
            itemDescription: "Juicy watermelon blended to perfection with ice.",
            itemPrice: 4.5,
            itemImage: "/images/watermelon-wonder.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Smoothies",
        items: [
          {
            itemName: "Berry Blast",
            itemDescription:
              "Strawberries, blueberries, and raspberries blended with yogurt.",
            itemPrice: 6.0,
            itemImage: "/images/berry-blast.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.0 },
              { size: "Large", price: 7.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Tropical Green Smoothie",
            itemDescription:
              "Spinach, pineapple, banana, and coconut water for a healthy boost.",
            itemPrice: 6.5,
            itemImage: "/images/tropical-green-smoothie.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.5 },
              { size: "Large", price: 7.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.7,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#facc15",
      secondaryColor: "#16a34a",
      accentColor: "#d9f99d",
      textColor: "#065f46",
      backgroundColor: "#fefce8",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 10,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 18. Fresh Juice & Smoothie Menu
  {
    id: "fresh-juice-smoothie",
    menuName: "Fresh Juice & Smoothie Menu",
    description:
      "Healthy, delicious, and freshly squeezed fruit juices and smoothies.",
    restaurantName: "Nature's Nectar",
    tagLine: "Pure, Fresh, Natural",
    sections: [
      {
        sectionName: "Juices",
        items: [
          {
            itemName: "Orange Zest",
            itemDescription:
              "Freshly squeezed oranges for a tangy and sweet refreshment.",
            itemPrice: 4.5,
            itemImage: "/images/orange-zest.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "3 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Apple & Carrot Juice",
            itemDescription:
              "Sweet apples blended with fresh carrots for a natural energy boost.",
            itemPrice: 5.0,
            itemImage: "/images/apple-carrot-juice.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.0 },
              { size: "Large", price: 6.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Smoothies",
        items: [
          {
            itemName: "Banana Berry Smoothie",
            itemDescription:
              "Banana, strawberry, and blueberry blended with almond milk.",
            itemPrice: 6.0,
            itemImage: "/images/banana-berry-smoothie.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.0 },
              { size: "Large", price: 7.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Mango Coconut Smoothie",
            itemDescription:
              "Mango puree blended with coconut milk for a tropical treat.",
            itemPrice: 6.5,
            itemImage: "/images/mango-coconut-smoothie.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.5 },
              { size: "Large", price: 7.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#f97316",
      secondaryColor: "#facc15",
      accentColor: "#fdba74",
      textColor: "#7c2d12",
      backgroundColor: "#fff7ed",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 19. Green Smoothie Café
  {
    id: "green-smoothie-cafe",
    menuName: "Green Smoothie Café",
    description:
      "Fresh and energizing green smoothies packed with vitamins and flavor.",
    restaurantName: "Green Glow",
    tagLine: "Sip Your Way to Health",
    sections: [
      {
        sectionName: "Green Smoothies",
        items: [
          {
            itemName: "Kale Detox",
            itemDescription:
              "Kale, spinach, apple, and cucumber blended for a refreshing detox.",
            itemPrice: 6.0,
            itemImage: "/images/kale-detox.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.0 },
              { size: "Large", price: 7.0 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Avocado Smoothie",
            itemDescription:
              "Creamy avocado with banana, spinach, and almond milk.",
            itemPrice: 6.5,
            itemImage: "/images/avocado-smoothie.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.5 },
              { size: "Large", price: 7.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Boost Drinks",
        items: [
          {
            itemName: "Ginger Lemonade",
            itemDescription:
              "Fresh ginger, lemon, and honey for a zesty immune boost.",
            itemPrice: 4.5,
            itemImage: "/images/ginger-lemonade.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 3.5 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
          {
            itemName: "Matcha Latte",
            itemDescription:
              "Premium matcha green tea with almond or oat milk.",
            itemPrice: 5.5,
            itemImage: "/images/matcha-latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#22c55e",
      secondaryColor: "#16a34a",
      accentColor: "#bbf7d0",
      textColor: "#064e3b",
      backgroundColor: "#f0fdf4",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 20. Cold-Pressed Juice & Wellness Bar
  {
    id: "cold-pressed-wellness",
    menuName: "Cold-Pressed Juice & Wellness Bar",
    description:
      "Nutritious cold-pressed juices and wellness shots to energize your day.",
    restaurantName: "Vital Sips",
    tagLine: "Health in Every Sip",
    sections: [
      {
        sectionName: "Cold-Pressed Juices",
        items: [
          {
            itemName: "Carrot Citrus",
            itemDescription:
              "Carrot, orange, and ginger pressed to perfection.",
            itemPrice: 5.5,
            itemImage: "/images/carrot-citrus.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Beetroot Bliss",
            itemDescription:
              "Fresh beetroot with apple and lemon for a nutrient-packed drink.",
            itemPrice: 5.75,
            itemImage: "/images/beetroot-bliss.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.75 },
              { size: "Large", price: 6.75 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Wellness Shots",
        items: [
          {
            itemName: "Ginger Shot",
            itemDescription:
              "Concentrated ginger juice to boost immunity and metabolism.",
            itemPrice: 3.5,
            itemImage: "/images/ginger-shot.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "2 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Turmeric Shot",
            itemDescription:
              "Fresh turmeric, lemon, and honey for anti-inflammatory benefits.",
            itemPrice: 3.75,
            itemImage: "/images/turmeric-shot.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "2 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#f97316",
      secondaryColor: "#f59e0b",
      accentColor: "#fed7aa",
      textColor: "#78350f",
      backgroundColor: "#fff7ed",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 10,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },
  // 21. Artisan Coffee & Espresso Bar
  {
    id: "artisan-coffee",
    menuName: "Artisan Coffee & Espresso Bar",
    description:
      "Premium hand-crafted coffees, espresso drinks, and signature beverages.",
    restaurantName: "Brew Masters",
    tagLine: "Crafted with Passion, Served with Love",
    sections: [
      {
        sectionName: "Espresso Drinks",
        items: [
          {
            itemName: "Classic Espresso",
            itemDescription:
              "Rich, bold espresso shot made from freshly ground beans.",
            itemPrice: 3.0,
            itemImage: "/images/classic-espresso.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Single", price: 3.0 },
              { size: "Double", price: 4.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "3 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Cappuccino",
            itemDescription:
              "Espresso with steamed milk and frothy foam on top.",
            itemPrice: 4.5,
            itemImage: "/images/cappuccino.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.0 },
              { size: "Large", price: 5.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Latte",
            itemDescription:
              "Smooth espresso combined with creamy steamed milk.",
            itemPrice: 4.75,
            itemImage: "/images/latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 4.5 },
              { size: "Large", price: 6.0 },
            ],
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Signature Drinks",
        items: [
          {
            itemName: "Caramel Macchiato",
            itemDescription:
              "Espresso layered with steamed milk and caramel drizzle.",
            itemPrice: 5.5,
            itemImage: "/images/caramel-macchiato.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.0 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Mocha Latte",
            itemDescription:
              "Espresso with chocolate syrup, steamed milk, and whipped cream.",
            itemPrice: 5.75,
            itemImage: "/images/mocha-latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.25 },
              { size: "Large", price: 6.75 },
            ],
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.8,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#4b5563",
      secondaryColor: "#1f2937",
      accentColor: "#fbbf24",
      textColor: "#111827",
      backgroundColor: "#f9fafb",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 10,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 22. Herbal Tea Lounge
  {
    id: "herbal-tea-lounge",
    menuName: "Herbal Tea Lounge",
    description: "A soothing selection of herbal teas and wellness infusions.",
    restaurantName: "Tranquil Teas",
    tagLine: "Relax, Refresh, Revive",
    sections: [
      {
        sectionName: "Herbal Teas",
        items: [
          {
            itemName: "Chamomile Calm",
            itemDescription:
              "Gentle chamomile flowers brewed to a relaxing perfection.",
            itemPrice: 4.0,
            itemImage: "/images/chamomile-calm.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Peppermint Breeze",
            itemDescription:
              "Fresh peppermint leaves steeped for a refreshing flavor.",
            itemPrice: 4.25,
            itemImage: "/images/peppermint-breeze.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "4 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Lemongrass Zest",
            itemDescription:
              "Lemongrass blended with ginger for a zesty boost.",
            itemPrice: 4.5,
            itemImage: "/images/lemongrass-zest.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
        ],
      },
      {
        sectionName: "Wellness Blends",
        items: [
          {
            itemName: "Detox Green",
            itemDescription:
              "Green tea combined with mint, lemon, and honey for detoxification.",
            itemPrice: 5.0,
            itemImage: "/images/detox-green.jpg",
            hasSize: false,
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Ginger Turmeric Infusion",
            itemDescription:
              "Ginger and turmeric brewed for anti-inflammatory benefits.",
            itemPrice: 5.25,
            itemImage: "/images/ginger-turmeric.jpg",
            hasSize: false,
            itemFeatured: false,
            itemPrepTime: "5 mins",
            itemRating: 4.7,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#059669",
      secondaryColor: "#047857",
      accentColor: "#d1fae5",
      textColor: "#065f46",
      backgroundColor: "#ecfdf5",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 8,
      boxRounded: 6,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },

  // 23. Modern Beverage & Specialty Drinks
  {
    id: "modern-beverage-bar",
    menuName: "Modern Beverage & Specialty Drinks",
    description:
      "Innovative drinks, shakes, and specialty beverages for all tastes.",
    restaurantName: "Liquid Lounge",
    tagLine: "Sip in Style",
    sections: [
      {
        sectionName: "Specialty Shakes",
        items: [
          {
            itemName: "Chocolate Overload",
            itemDescription:
              "Rich chocolate shake with whipped cream and chocolate drizzle.",
            itemPrice: 6.5,
            itemImage: "/images/chocolate-overload.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.5 },
              { size: "Large", price: 7.5 },
            ],
            itemFeatured: true,
            itemPrepTime: "6 mins",
            itemRating: 4.9,
          },
          {
            itemName: "Strawberry Dream",
            itemDescription:
              "Fresh strawberries blended into a creamy milkshake.",
            itemPrice: 6.25,
            itemImage: "/images/strawberry-dream.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.25 },
              { size: "Large", price: 7.25 },
            ],
            itemFeatured: false,
            itemPrepTime: "6 mins",
            itemRating: 4.8,
          },
        ],
      },
      {
        sectionName: "Innovative Drinks",
        items: [
          {
            itemName: "Iced Matcha Latte",
            itemDescription:
              "Smooth matcha with ice, milk, and a touch of honey.",
            itemPrice: 5.75,
            itemImage: "/images/iced-matcha-latte.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.25 },
              { size: "Large", price: 6.75 },
            ],
            itemFeatured: true,
            itemPrepTime: "5 mins",
            itemRating: 4.8,
          },
          {
            itemName: "Cold Brew Coffee",
            itemDescription:
              "Smooth cold brew served over ice with optional milk or syrup.",
            itemPrice: 5.5,
            itemImage: "/images/cold-brew-coffee.jpg",
            hasSize: true,
            itemSizes: [
              { size: "Small", price: 5.0 },
              { size: "Large", price: 6.5 },
            ],
            itemFeatured: false,
            itemPrepTime: "4 mins",
            itemRating: 4.7,
          },
        ],
      },
    ],
    customizationSchema: {
      primaryColor: "#1e3a8a",
      secondaryColor: "#1e40af",
      accentColor: "#c7d2fe",
      textColor: "#1e3a8a",
      backgroundColor: "#f0f5ff",
      sectionSpacing: 12,
      itemSpacing: 10,
      menuRounded: 10,
      boxRounded: 8,
      imageRounded: 8,
      mainFontFamily: "font-pacifico",
      mainFontSize: "text-3xl",
      mainFontWeight: "font-bold",
      sectionFontFamily: "font-raleway",
      sectionFontSize: "text-2xl",
      sectionFontWeight: "font-semibold",
      itemFontFamily: "font-inter",
      itemFontSize: "text-base",
      itemFontWeight: "font-medium",
      descriptionFontFamily: "font-inter",
      descriptionFontSize: "text-sm",
      descriptionFontWeight: "font-normal",
      priceFontFamily: "font-inter",
      priceFontSize: "text-base",
      priceFontWeight: "font-bold",
    },
  },
];
