import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Recipes } from './pages/Recipes';
import { Ingredients } from './pages/Ingredients';
import { Production } from './pages/Production';
import { ShoppingListPage } from './pages/ShoppingList';
import { SettingsPage } from './pages/Settings';
import { AppRoute, Recipe, Ingredient, ShoppingItem, Currency, CURRENCY_SYMBOLS, UserSettings, Sale } from './types';

// Mock Initial Data - Rich Set for better UX
const INITIAL_INGREDIENTS: Ingredient[] = [
  { id: '1', name: 'Farinha de Trigo', unit: 'kg', price: 5.50, packageSize: 1, currentStock: 2, updatedAt: new Date().toISOString() },
  { id: '2', name: 'Ovos', unit: 'un', price: 18.00, packageSize: 30, currentStock: 12, updatedAt: new Date().toISOString() },
  { id: '3', name: 'Leite Condensado', unit: 'g', price: 6.90, packageSize: 395, currentStock: 400, updatedAt: new Date().toISOString() },
  { id: '4', name: 'Chocolate 50%', unit: 'g', price: 35.00, packageSize: 1000, currentStock: 500, updatedAt: new Date().toISOString() },
  { id: '5', name: 'Manteiga', unit: 'g', price: 12.00, packageSize: 200, currentStock: 100, updatedAt: new Date().toISOString() },
  { id: '6', name: 'Cenoura', unit: 'kg', price: 4.50, packageSize: 1, currentStock: 0.5, updatedAt: new Date().toISOString() },
  { id: '7', name: 'Açúcar Refinado', unit: 'kg', price: 4.20, packageSize: 1, currentStock: 1, updatedAt: new Date().toISOString() },
  { id: '8', name: 'Óleo de Soja', unit: 'ml', price: 8.00, packageSize: 900, currentStock: 900, updatedAt: new Date().toISOString() },
  { id: '9', name: 'Fermento em Pó', unit: 'g', price: 5.00, packageSize: 100, currentStock: 80, updatedAt: new Date().toISOString() },
  { id: '10', name: 'Peito de Frango', unit: 'kg', price: 22.00, packageSize: 1, currentStock: 0, updatedAt: new Date().toISOString() },
  // Novos Ingredientes para as 7 novas receitas
  { id: '11', name: 'Coco Ralado', unit: 'g', price: 5.00, packageSize: 100, currentStock: 0, updatedAt: new Date().toISOString() },
  { id: '12', name: 'Creme de Leite', unit: 'g', price: 3.50, packageSize: 200, currentStock: 200, updatedAt: new Date().toISOString() },
  { id: '13', name: 'Fubá Mimoso', unit: 'kg', price: 4.50, packageSize: 1, currentStock: 1, updatedAt: new Date().toISOString() },
  { id: '14', name: 'Biscoito Maizena', unit: 'g', price: 6.00, packageSize: 400, currentStock: 0, updatedAt: new Date().toISOString() },
  { id: '15', name: 'Polvilho Azedo', unit: 'kg', price: 8.00, packageSize: 1, currentStock: 0, updatedAt: new Date().toISOString() },
  { id: '16', name: 'Queijo Minas Padrão', unit: 'kg', price: 45.00, packageSize: 1, currentStock: 0, updatedAt: new Date().toISOString() },
  { id: '17', name: 'Leite Integral', unit: 'l', price: 5.00, packageSize: 1, currentStock: 1, updatedAt: new Date().toISOString() },
];

const INITIAL_RECIPES: Recipe[] = [
  // 1. Brigadeiro
  {
    id: '101',
    name: 'Brigadeiro Gourmet',
    yield: 25,
    yieldUnit: 'unidades',
    prepTimeMinutes: 40,
    ingredients: [
      { ingredientId: '3', quantity: 395, calculatedCost: 6.90 },
      { ingredientId: '4', quantity: 50, calculatedCost: 1.75 },
      { ingredientId: '5', quantity: 15, calculatedCost: 0.90 }
    ],
    totalCost: 9.55,
    costPerUnit: 0.38,
    targetMarginPercent: 100,
    suggestedPrice: 0.76,
    actualPrice: 1.50,
    shelfLifeDays: 5,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1599342540306-3843926573c5?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'O clássico brasileiro feito com chocolate 50% cacau e manteiga extra. Cremoso e irresistível.'
  },
  // 2. Bolo de Cenoura
  {
    id: '102',
    name: 'Bolo de Cenoura Vulcão',
    yield: 12,
    yieldUnit: 'fatias',
    prepTimeMinutes: 60,
    ingredients: [
      { ingredientId: '6', quantity: 0.3, calculatedCost: 1.35 },
      { ingredientId: '8', quantity: 200, calculatedCost: 1.77 },
      { ingredientId: '2', quantity: 3, calculatedCost: 1.80 },
      { ingredientId: '7', quantity: 0.4, calculatedCost: 1.68 },
      { ingredientId: '1', quantity: 0.3, calculatedCost: 1.65 },
      { ingredientId: '9', quantity: 15, calculatedCost: 0.75 },
      { ingredientId: '4', quantity: 150, calculatedCost: 5.25 },
      { ingredientId: '5', quantity: 20, calculatedCost: 1.20 }
    ],
    totalCost: 15.45,
    costPerUnit: 1.29,
    targetMarginPercent: 120,
    suggestedPrice: 2.83,
    actualPrice: 5.00,
    shelfLifeDays: 3,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1595101666613-2d2508779973?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Massa fofinha de cenoura fresca coberta com uma generosa calda de ganache de chocolate.'
  },
  // 3. Coxinha
  {
    id: '103',
    name: 'Coxinha de Frango com Catupiry',
    yield: 50,
    yieldUnit: 'minis',
    prepTimeMinutes: 90,
    ingredients: [
      { ingredientId: '1', quantity: 0.5, calculatedCost: 2.75 },
      { ingredientId: '10', quantity: 0.5, calculatedCost: 11.00 },
      { ingredientId: '5', quantity: 50, calculatedCost: 3.00 },
      { ingredientId: '8', quantity: 500, calculatedCost: 4.44 }
    ],
    totalCost: 21.19,
    costPerUnit: 0.42,
    targetMarginPercent: 150,
    suggestedPrice: 1.06,
    actualPrice: 1.20,
    shelfLifeDays: 1,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1603565983796-0160d5c808f9?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Massa crocante por fora e macia por dentro, com recheio cremoso de frango temperado.'
  },
  // 4. Brownie (Novo)
  {
    id: '104',
    name: 'Brownie Super Chocolatudo',
    yield: 9,
    yieldUnit: 'pedacos',
    prepTimeMinutes: 45,
    ingredients: [
      { ingredientId: '4', quantity: 200, calculatedCost: 7.00 }, // 200g choc
      { ingredientId: '5', quantity: 100, calculatedCost: 6.00 }, // 100g manteiga
      { ingredientId: '2', quantity: 3, calculatedCost: 1.80 },   // 3 ovos
      { ingredientId: '7', quantity: 0.2, calculatedCost: 0.84 }, // 200g açúcar
      { ingredientId: '1', quantity: 0.1, calculatedCost: 0.55 }  // 100g farinha
    ],
    totalCost: 16.19,
    costPerUnit: 1.80,
    targetMarginPercent: 100,
    suggestedPrice: 3.60,
    actualPrice: 6.00,
    shelfLifeDays: 7,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Casquinha craquelada, interior úmido e sabor intenso de chocolate nobre.'
  },
  // 5. Pão de Queijo (Novo)
  {
    id: '105',
    name: 'Pão de Queijo da Serra',
    yield: 30,
    yieldUnit: 'unidades',
    prepTimeMinutes: 40,
    ingredients: [
      { ingredientId: '15', quantity: 0.5, calculatedCost: 4.00 }, // 500g polvilho
      { ingredientId: '16', quantity: 0.25, calculatedCost: 11.25 }, // 250g queijo
      { ingredientId: '2', quantity: 2, calculatedCost: 1.20 }, // 2 ovos
      { ingredientId: '17', quantity: 0.1, calculatedCost: 0.50 }, // 100ml leite
      { ingredientId: '8', quantity: 50, calculatedCost: 0.44 } // 50ml oleo
    ],
    totalCost: 17.39,
    costPerUnit: 0.58,
    targetMarginPercent: 120,
    suggestedPrice: 1.27,
    actualPrice: 2.00,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1597698579976-13a890731f4f?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Feito com queijo curado de verdade. Dourado por fora, elástico e saboroso por dentro.'
  },
  // 6. Beijinho (Novo)
  {
    id: '106',
    name: 'Beijinho de Coco Fresco',
    yield: 25,
    yieldUnit: 'unidades',
    prepTimeMinutes: 35,
    ingredients: [
      { ingredientId: '3', quantity: 395, calculatedCost: 6.90 }, // 1 lata leite cond
      { ingredientId: '11', quantity: 100, calculatedCost: 5.00 }, // 100g coco
      { ingredientId: '5', quantity: 15, calculatedCost: 0.90 } // 15g manteiga
    ],
    totalCost: 12.80,
    costPerUnit: 0.51,
    targetMarginPercent: 100,
    suggestedPrice: 1.02,
    actualPrice: 1.50,
    shelfLifeDays: 5,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1626248557991-6205777484df?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Docinho tradicional enrolado no coco ralado, com cravo da índia para decorar.'
  },
  // 7. Mousse de Chocolate (Novo)
  {
    id: '107',
    name: 'Mousse Aerada de Chocolate',
    yield: 6,
    yieldUnit: 'taças',
    prepTimeMinutes: 20,
    ingredients: [
      { ingredientId: '4', quantity: 200, calculatedCost: 7.00 }, // 200g choc
      { ingredientId: '12', quantity: 200, calculatedCost: 3.50 }, // 200g creme leite
      { ingredientId: '2', quantity: 3, calculatedCost: 1.80 } // 3 ovos (claras)
    ],
    totalCost: 12.30,
    costPerUnit: 2.05,
    targetMarginPercent: 150,
    suggestedPrice: 5.12,
    actualPrice: 8.00,
    shelfLifeDays: 2,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Sobremesa leve e aerada, feita com chocolate nobre. Derrete na boca.'
  },
  // 8. Empadão de Frango (Novo)
  {
    id: '108',
    name: 'Empadão Real de Frango',
    yield: 8,
    yieldUnit: 'fatias',
    prepTimeMinutes: 90,
    ingredients: [
      { ingredientId: '1', quantity: 0.4, calculatedCost: 2.20 }, // 400g farinha
      { ingredientId: '5', quantity: 200, calculatedCost: 12.00 }, // 200g manteiga
      { ingredientId: '10', quantity: 0.5, calculatedCost: 11.00 }, // 500g frango
      { ingredientId: '2', quantity: 1, calculatedCost: 0.60 } // 1 ovo pincelar
    ],
    totalCost: 25.80,
    costPerUnit: 3.22,
    targetMarginPercent: 110,
    suggestedPrice: 6.77,
    actualPrice: 12.00,
    shelfLifeDays: 2,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1588691880590-7d3460023249?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Massa podre que desmancha na boca, recheio úmido e tempero caseiro.'
  },
  // 9. Palha Italiana (Novo)
  {
    id: '109',
    name: 'Palha Italiana Artesanal',
    yield: 10,
    yieldUnit: 'unidades',
    prepTimeMinutes: 30,
    ingredients: [
      { ingredientId: '3', quantity: 395, calculatedCost: 6.90 }, // 1 lata leite cond
      { ingredientId: '4', quantity: 50, calculatedCost: 1.75 }, // 50g chocolate
      { ingredientId: '14', quantity: 100, calculatedCost: 1.50 }, // 100g biscoito
      { ingredientId: '5', quantity: 15, calculatedCost: 0.90 } // 15g manteiga
    ],
    totalCost: 11.05,
    costPerUnit: 1.10,
    targetMarginPercent: 120,
    suggestedPrice: 2.43,
    actualPrice: 4.50,
    shelfLifeDays: 15,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1549405628-98440d42173f?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'A combinação perfeita de brigadeiro cremoso com pedaços crocantes de biscoito.'
  },
  // 10. Bolo de Fubá (Novo)
  {
    id: '110',
    name: 'Bolo de Fubá da Vovó',
    yield: 12,
    yieldUnit: 'fatias',
    prepTimeMinutes: 50,
    ingredients: [
      { ingredientId: '13', quantity: 0.2, calculatedCost: 0.90 }, // 200g fuba
      { ingredientId: '1', quantity: 0.2, calculatedCost: 1.10 }, // 200g farinha
      { ingredientId: '8', quantity: 150, calculatedCost: 1.33 }, // 150ml oleo
      { ingredientId: '2', quantity: 3, calculatedCost: 1.80 }, // 3 ovos
      { ingredientId: '7', quantity: 0.3, calculatedCost: 1.26 }, // 300g açucar
      { ingredientId: '9', quantity: 15, calculatedCost: 0.75 } // 15g fermento
    ],
    totalCost: 7.14,
    costPerUnit: 0.59,
    targetMarginPercent: 150,
    suggestedPrice: 1.48,
    actualPrice: 3.50,
    shelfLifeDays: 4,
    lastUpdated: new Date().toISOString(),
    imageUrl: 'https://images.unsplash.com/photo-1610609341492-7f24d4850730?q=80&w=600&auto=format&fit=crop',
    marketingDescription: 'Bolo simples e aromático, perfeito para acompanhar um café fresco.'
  }
];

const INITIAL_SETTINGS: UserSettings = {
  businessName: '',
  ownerName: '',
  phoneNumber: '',
  monthlyGoal: 5000
};

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.DASHBOARD);
  
  // Currency State
  const [currency, setCurrency] = useState<Currency>(() => {
    return (localStorage.getItem('lume_currency') as Currency) || 'BRL';
  });

  // Data persistence
  const [recipes, setRecipes] = useState<Recipe[]>(() => {
    const saved = localStorage.getItem('lume_recipes');
    return saved ? JSON.parse(saved) : INITIAL_RECIPES;
  });
  
  const [ingredients, setIngredients] = useState<Ingredient[]>(() => {
    const saved = localStorage.getItem('lume_ingredients');
    return saved ? JSON.parse(saved) : INITIAL_INGREDIENTS;
  });

  const [shoppingItems, setShoppingItems] = useState<ShoppingItem[]>(() => {
    const saved = localStorage.getItem('lume_shopping_list');
    return saved ? JSON.parse(saved) : [];
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('lume_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });

  // NEW: Sales History
  const [sales, setSales] = useState<Sale[]>(() => {
    const saved = localStorage.getItem('lume_sales');
    return saved ? JSON.parse(saved) : [];
  });

  // Persist Data
  useEffect(() => {
    localStorage.setItem('lume_recipes', JSON.stringify(recipes));
  }, [recipes]);

  useEffect(() => {
    localStorage.setItem('lume_ingredients', JSON.stringify(ingredients));
  }, [ingredients]);

  useEffect(() => {
    localStorage.setItem('lume_shopping_list', JSON.stringify(shoppingItems));
  }, [shoppingItems]);

  useEffect(() => {
    localStorage.setItem('lume_currency', currency);
  }, [currency]);

  useEffect(() => {
    localStorage.setItem('lume_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('lume_sales', JSON.stringify(sales));
  }, [sales]);

  // When ingredient prices change, we should update recipe costs.
  useEffect(() => {
    setRecipes(prevRecipes => {
      return prevRecipes.map(recipe => {
        let newTotalCost = 0;
        const newIngredients = recipe.ingredients.map(ri => {
           const baseIng = ingredients.find(i => i.id === ri.ingredientId);
           let cost = 0;
           if (baseIng) {
             const pricePerUnit = baseIng.price / baseIng.packageSize;
             cost = pricePerUnit * ri.quantity;
           }
           newTotalCost += cost;
           return { ...ri, calculatedCost: cost };
        });

        // Other Costs logic would go here if we wanted deeper recalc, but for price changes this is mostly fine
        const otherCostsTotal = (recipe.otherCosts || []).reduce((acc, curr) => acc + curr.cost, 0);

        return {
           ...recipe,
           ingredients: newIngredients,
           totalCost: newTotalCost + otherCostsTotal,
           costPerUnit: (newTotalCost + otherCostsTotal) / (recipe.yield || 1)
        };
      });
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ingredients]); 

  const currencySymbol = CURRENCY_SYMBOLS[currency];

  const renderPage = () => {
    switch (route) {
      case AppRoute.DASHBOARD:
        return <Dashboard recipes={recipes} sales={sales} setSales={setSales} settings={settings} currencySymbol={currencySymbol} />;
      case AppRoute.RECIPES:
        return <Recipes recipes={recipes} setRecipes={setRecipes} ingredients={ingredients} setIngredients={setIngredients} currencySymbol={currencySymbol} settings={settings} />;
      case AppRoute.INGREDIENTS:
        return <Ingredients ingredients={ingredients} setIngredients={setIngredients} currencySymbol={currencySymbol} />;
      case AppRoute.PRODUCTION:
        return <Production recipes={recipes} ingredients={ingredients} setIngredients={setIngredients} currencySymbol={currencySymbol} />;
      case AppRoute.SHOPPING_LIST:
        return <ShoppingListPage items={shoppingItems} setItems={setShoppingItems} currencySymbol={currencySymbol} settings={settings} />;
      case AppRoute.SETTINGS:
        return <SettingsPage settings={settings} setSettings={setSettings} currencySymbol={currencySymbol} />;
      default:
        return <Dashboard recipes={recipes} sales={sales} setSales={setSales} settings={settings} currencySymbol={currencySymbol} />;
    }
  };

  return (
    <Layout activeRoute={route} onNavigate={setRoute} currency={currency} setCurrency={setCurrency}>
      {renderPage()}
    </Layout>
  );
};

export default App;