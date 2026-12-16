import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

const recipes = [
  {
    id: 'minecraft-cake',
    name: 'Gâteau Minecraft Traditionnel',
    category: 'Pâtisserie',
    difficulty: 'Chef',
    prepTime: 45,
    hungerPoints: 7,
    minecraftGrid: [
      'milk_bucket', 'milk_bucket', 'milk_bucket',
      'sugar',       'egg',         'sugar',
      'wheat',       'wheat',       'wheat'
    ],
    realIngredients: [
      '300g de farine de blé',
      '3 gros œufs frais',
      '200ml de lait entier',
      '150g de sucre en poudre',
      'Glaçage royal blanc et pâte de fruits rouge'
    ],
    steps: [
      'Préchauffer le four à 180°C (350°F) et beurrer deux moules carrés de 20cm.',
      'Tamiser la farine avec le sucre, incorporer les œufs et le lait au fouet.',
      'Enfourner 35 minutes puis recouvrir du glaçage pixel rouge et blanc.'
    ]
  },
  {
    id: 'suspicious-stew',
    name: 'Soupe Suspecte aux Champignons',
    category: 'Plats chauds',
    difficulty: 'Facile',
    prepTime: 20,
    hungerPoints: 6,
    minecraftGrid: [
      null,          'red_mushroom',   null,
      null,          'brown_mushroom', null,
      'cornflower',  'bowl',           null
    ],
    realIngredients: [
      '250g de champignons de Paris émincés',
      '150g de cèpes ou shiitakés',
      '1 oignon moyen émincé',
      '400ml de bouillon de légumes chaud',
      'Pétales de bleuet comestibles'
    ],
    steps: [
      'Faire suer les oignons et les champignons dans une casserole avec du beurre.',
      'Mouiller avec le bouillon et laisser mijoter 15 minutes.',
      'Mixer finement et servir dans un bol en bois garni de fleurs de bleuet.'
    ]
  },
  {
    id: 'pumpkin-pie',
    name: 'Tarte à la Citrouille d’Automne',
    category: 'Pâtisserie',
    difficulty: 'Moyen',
    prepTime: 40,
    hungerPoints: 8,
    minecraftGrid: [
      null,      null,      null,
      'pumpkin', 'sugar',   'egg',
      null,      null,      null
    ],
    realIngredients: [
      '1 pâte brisée pur beurre',
      '400g de purée de courge ou citrouille',
      '100g de sucre roux',
      '2 œufs battus',
      '1 cuillère à café d’épices à pain d’épices'
    ],
    steps: [
      'Fouetter la purée de citrouille avec les œufs, le sucre et les épices.',
      'Verser la préparation sur le fond de tarte préalablement piqué.',
      'Cuire 40 minutes à 180°C jusqu’à ce que le centre soit pris.'
    ]
  },
  {
    id: 'golden-apple',
    name: 'Pomme Dorée Caramélisée',
    category: 'En-cas',
    difficulty: 'Facile',
    prepTime: 15,
    hungerPoints: 4,
    minecraftGrid: [
      'gold_ingot', 'gold_ingot', 'gold_ingot',
      'gold_ingot', 'apple',      'gold_ingot',
      'gold_ingot', 'gold_ingot', 'gold_ingot'
    ],
    realIngredients: [
      '4 belles pommes Golden ou Gala',
      '200g de sucre cristal',
      '50g de beurre demi-sel',
      'Paillettes d’or alimentaire comestibles'
    ],
    steps: [
      'Faire fondre le sucre en caramel doré sans remuer.',
      'Ajouter le beurre hors du feu pour obtenir un caramel soyeux.',
      'Tremper les pommes piquées sur bâtonnet et saupoudrer d’or alimentaire.'
    ]
  },
  {
    id: 'chocolate-cookie',
    name: 'Cookies aux Pépites de Cacao',
    category: 'Pâtisserie',
    difficulty: 'Facile',
    prepTime: 25,
    hungerPoints: 2,
    minecraftGrid: [
      null,    null,          null,
      'wheat', 'cocoa_beans', 'wheat',
      null,    null,          null
    ],
    realIngredients: [
      '250g de farine de blé',
      '120g de beurre mou',
      '100g de sucre cassonade',
      '1 œuf',
      '150g de pépites de chocolat noir'
    ],
    steps: [
      'Crémer le beurre mou avec la cassonade puis incorporer l’œuf.',
      'Ajouter la farine et les pépites de chocolat sans trop travailler la pâte.',
      'Former des boules espacées sur une plaque et cuire 11 minutes à 180°C.'
    ]
  },
  {
    id: 'villager-bread',
    name: 'Pain Doré de Villageois',
    category: 'Pâtisserie',
    difficulty: 'Facile',
    prepTime: 35,
    hungerPoints: 5,
    minecraftGrid: [
      null,    null,    null,
      'wheat', 'wheat', 'wheat',
      null,    null,    null
    ],
    realIngredients: [
      '500g de farine T65',
      '320ml d’eau tiède',
      '1 sachet de levure boulangère sèche',
      '10g de sel fin'
    ],
    steps: [
      'Mélanger farine, levure, eau tiède et sel puis pétrir 8 minutes.',
      'Laisser lever sous un torchon puis façonner un pain rectangulaire.',
      'Cuire 25 minutes à 220°C avec un ramequin d’eau pour une croûte dorée.'
    ]
  },
  {
    id: 'rabbit-stew',
    name: 'Ragoût de Lapin du Chasseur',
    category: 'Plats chauds',
    difficulty: 'Chef',
    prepTime: 45,
    hungerPoints: 10,
    minecraftGrid: [
      null,     'cooked_rabbit', null,
      'carrot', 'baked_potato',  'brown_mushroom',
      null,     'bowl',          null
    ],
    realIngredients: [
      '4 cuisses de lapin fermier',
      '3 carottes coupées en rondelles',
      '3 pommes de terre à chair ferme',
      '150g de champignons de Paris',
      '500ml de bouillon de volaille et thym'
    ],
    steps: [
      'Faire dorer les morceaux de lapin dans une cocotte avec un filet d’huile.',
      'Ajouter les carottes, les champignons, le thym et mouiller avec le bouillon.',
      'Incorporer les pommes de terre à mi-cuisson et laisser mijoter 30 minutes.'
    ]
  },
  {
    id: 'beetroot-soup',
    name: 'Bortsch Rubis aux Betteraves',
    category: 'Plats chauds',
    difficulty: 'Moyen',
    prepTime: 30,
    hungerPoints: 6,
    minecraftGrid: [
      'beetroot', 'beetroot', 'beetroot',
      'beetroot', 'beetroot', 'beetroot',
      null,       'bowl',     null
    ],
    realIngredients: [
      '500g de betteraves rouges cuites',
      '1 pomme de terre moyenne',
      '1 oignon émincé',
      '600ml de bouillon de légumes',
      '2 cuillères à soupe de crème fraîche'
    ],
    steps: [
      'Faire revenir l’oignon puis ajouter les betteraves et la pomme de terre en dés.',
      'Verser le bouillon chaud et cuire 20 minutes à couvert.',
      'Mixer jusqu’à obtenir un velouté rubis et servir avec une pointe de crème.'
    ]
  },
  {
    id: 'golden-carrot',
    name: 'Carottes Rôties au Miel Doré',
    category: 'En-cas',
    difficulty: 'Moyen',
    prepTime: 25,
    hungerPoints: 6,
    minecraftGrid: [
      'gold_nugget', 'gold_nugget', 'gold_nugget',
      'gold_nugget', 'carrot',      'gold_nugget',
      'gold_nugget', 'gold_nugget', 'gold_nugget'
    ],
    realIngredients: [
      '1 botte de jeunes carottes fanes',
      '2 cuillères à soupe de miel doré',
      '30g de beurre fondu',
      '1 pincée de fleur de sel et cumin'
    ],
    steps: [
      'Brosser les carottes et les disposer sur une plaque recouverte de papier cuisson.',
      'Napper du mélange beurre fondu, miel et cumin.',
      'Rôtir 20 minutes à 200°C en retournant à mi-cuisson pour caraméliser.'
    ]
  },
  {
    id: 'glistering-melon',
    name: 'Brochette de Pastèque Étincelante',
    category: 'En-cas',
    difficulty: 'Facile',
    prepTime: 10,
    hungerPoints: 4,
    minecraftGrid: [
      'gold_nugget', 'gold_nugget', 'gold_nugget',
      'gold_nugget', 'melon_slice', 'gold_nugget',
      'gold_nugget', 'gold_nugget', 'gold_nugget'
    ],
    realIngredients: [
      '1/2 pastèque bien fraîche sans pépins',
      '1 citron vert (jus et zeste)',
      '1 cuillère à soupe de sirop d’érable doré',
      'Quelques feuilles de menthe fraîche'
    ],
    steps: [
      'Découper la pastèque en cubes réguliers façon blocs Minecraft.',
      'Monter les cubes sur des piques en bois avec des feuilles de menthe.',
      'Arroser de jus de citron vert et d’un filet de sirop doré juste avant de servir.'
    ]
  }
];

const VALID_CATEGORIES = ['Pâtisserie', 'Plats chauds', 'En-cas'];
const VALID_DIFFICULTIES = ['Facile', 'Moyen', 'Chef'];
const ID_PATTERN = /^[a-z0-9-]+$/;

// Route 1 : Liste complète avec filtrage et validation des paramètres
app.get('/api/items', (req, res) => {
  const { category, difficulty, maxTime, q } = req.query;
  let result = recipes;

  if (category !== undefined && category !== '' && category !== 'Tous') {
    if (!VALID_CATEGORIES.includes(category)) {
      return res.status(400).json({
        error: `Paramètre 'category' invalide : '${category}'. Valeurs autorisées : ${VALID_CATEGORIES.join(', ')}.`
      });
    }
    result = result.filter(r => r.category === category);
  }

  if (difficulty !== undefined && difficulty !== '' && difficulty !== 'Tous') {
    if (!VALID_DIFFICULTIES.includes(difficulty)) {
      return res.status(400).json({
        error: `Paramètre 'difficulty' invalide : '${difficulty}'. Valeurs autorisées : ${VALID_DIFFICULTIES.join(', ')}.`
      });
    }
    result = result.filter(r => r.difficulty === difficulty);
  }

  if (maxTime !== undefined && maxTime !== '') {
    const parsedMaxTime = Number(maxTime);
    if (!Number.isFinite(parsedMaxTime) || parsedMaxTime <= 0) {
      return res.status(400).json({
        error: `Paramètre 'maxTime' invalide : '${maxTime}'. Un nombre positif de minutes est attendu.`
      });
    }
    result = result.filter(r => r.prepTime <= parsedMaxTime);
  }

  if (q !== undefined && q !== '') {
    const query = String(q).trim().toLowerCase();
    result = result.filter(r => r.name.toLowerCase().includes(query));
  }

  res.json(result);
});

// Route 2 : Détail par ID avec validation du format et erreur 404
app.get('/api/items/:id', (req, res) => {
  const { id } = req.params;
  if (!ID_PATTERN.test(id)) {
    return res.status(400).json({
      error: `Identifiant '${id}' invalide. Seuls les lettres minuscules, chiffres et tirets sont autorisés.`
    });
  }

  const recipe = recipes.find(r => r.id === id);
  if (!recipe) {
    return res.status(404).json({ error: `Recette '${id}' introuvable.` });
  }
  res.json(recipe);
});

app.listen(3001, () => {
  console.log('API CookingCraft active sur http://localhost:3001/api/items');
});