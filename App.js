import React, { useState } from "react";
import { SafeAreaView, Alert, StyleSheet } from "react-native";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";

export default function App() {
  const [screen, setScreen] = useState("list"); // "list" | "details" | "cart"
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const openDetails = (product) => {
    setSelectedProduct(product);
    setScreen("details");
  };

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    Alert.alert("Ajouté", `${product.title} a été ajouté au panier.`);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleBuyConfirm = (product) => {
    // exemple rapide: confirmation puis ajout au panier
    Alert.alert(
      "Acheter",
      `Voulez-vous acheter : ${product.title} ?`,
      [
        { text: "Annuler", style: "cancel" },
        { text: "OK", onPress: () => addToCart(product) }
      ]
    );
  };

  const openCart = () => setScreen("cart");
  const goBack = () => setScreen("list");

  return (
    <SafeAreaView style={styles.container}>
      {screen === "list" && (
        <ProductList
          onBuy={handleBuyConfirm}
          onProductPress={openDetails}
          onOpenCart={openCart}
          allowOutOfStockPurchase={true}
        />
      )}
      {screen === "details" && selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onBack={goBack}
          onAddToCart={addToCart}
          onOpenCart={openCart}
        />
      )}
      {screen === "cart" && (
        <Cart items={cart} onBack={goBack} onRemove={removeFromCart} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
});
