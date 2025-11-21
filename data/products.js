const products = [
  {
    id: 1,
    title: "Nike Air Max",
    price: 1299,
    description: "Confort maximal. Semelle Air pour un amorti exceptionnel.",
    image: require("../assets/nike.png"),
    inStock: false
  },
  {
    id: 2,
    title: "Adidas Ultraboost",
    price: 1599,
    description: "Énergie Boost, légèreté et maintien optimal.",
    image: require("../assets/adidas.png"),
    inStock: true
  },
  {
    id: 3,
    title: "Puma RS-X",
    price: 1099,
    description: "Design moderne, excellente durabilité.",
    image: require("../assets/puma.png"),
    inStock: true
  },
  {
    id: 'p4',
    title: 'Baskets Classiques',
    price: '700 MAD',
    description: 'Baskets classiques en cuir, confort et style intemporel.',
    image: require("../assets/basket.png"),
    inStock: true
  }
];

export default products;
