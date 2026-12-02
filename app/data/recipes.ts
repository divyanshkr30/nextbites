
export type Recipe = {
  id: string;
  title: string;
  emoji: string;
  minutes: number;
  difficulty: "Easy" | "Medium" | "Hard";
  cuisine: string;
  ingredients: string[];
  steps: string[];
};

export const recipes: Recipe[] = [
  {
    id: "margherita-pizza",
    title: "Margherita Pizza",
    emoji: "🍕",
    minutes: 35,
    difficulty: "Medium",
    cuisine: "Italian",
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"],
    steps: ["Prepare the dough.", "Spread tomato sauce.", "Add mozzarella and basil.", "Bake until golden."],
  },

  {
   id: "chocolate-cake",
    title: "Chocolate Cake",
    emoji: "🍰",
    minutes: 45,
    difficulty: "Easy",
    cuisine: "Dessert",
    ingredients: ["Flour", "Sugar", "Cocoa powder", "Eggs", "Milk"],
    steps: ["Mix all ingredients.", "Pour into a cake pan.", "Bake until cooked.", "Let it cool and serve."],
  },
  {
    id: "vegetable-pasta",
    title: "Vegetable Pasta",
    emoji: "🍝",
    minutes: 25,
    difficulty: "Easy",
    cuisine: "Italian",
    ingredients: ["Pasta", "Tomatoes", "Onion", "Capsicum"],
    steps: ["Boil the pasta.", "Chop the vegetables.", "Cook vegetables in a pan.", "Mix pasta and serve."],
  },
  {
    id: "sushi-rolls",
    title: "Sushi Rolls",
    emoji: "🍣",
    minutes: 50,
    difficulty: "Hard",
    cuisine: "Japanese",
    ingredients: ["Sushi rice", "Nori", "Cucumber", "Avocado"],
    steps: ["Cook the sushi rice.", "Place rice on nori.", "Add vegetables.", "Roll and slice."],
  },
  {
    id: "pancakes",
    title: "Fluffy Pancakes",
    emoji: "🥞",
    minutes: 20,
    difficulty: "Easy",
    cuisine: "American",
    ingredients: ["Flour", "Milk", "Egg", "Sugar", "Baking powder"],
    steps: ["Mix the ingredients.", "Heat a pan.", "Pour the batter.", "Flip and cook both sides."],
  },
  {
    id: "tacos",
    title: "Mexican Tacos",
    emoji: "🌮",
    minutes: 30,
    difficulty: "Medium",
    cuisine: "Mexican",
    ingredients: ["Taco shells", "Beans", "Tomatoes", "Lettuce", "Cheese"],
    steps: ["Prepare the filling.", "Heat the taco shells.", "Add the filling.", "Top with cheese and serve."],
  },
];


export function getRecipe(id: string): Recipe | undefined {
  return recipes.find((recipe) => recipe.id === id);
}