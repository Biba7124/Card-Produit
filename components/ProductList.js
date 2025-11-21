import React from "react";
import {
  View,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Text,
} from "react-native";
import ProductCard from "./ProductCard";
import products from "../data/products"; // <-- import depuis data

export default function ProductList({
  onBuy,
  onProductPress,
  onOpenCart,
  allowOutOfStockPurchase = false,
}) {
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Produits</Text>
        <TouchableOpacity onPress={onOpenCart} style={styles.cartButton}>
          <Text style={styles.cartText}>Panier</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.col}>
            <ProductCard
              product={item}
              onBuy={onBuy}
              onPress={() => onProductPress?.(item)}
              allowOutOfStockPurchase={allowOutOfStockPurchase}
            />
          </View>
        )}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
  },
  headerTitle: { fontSize: 20, fontWeight: "700" },
  cartButton: {
    backgroundColor: "#007bff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  cartText: { color: "#fff", fontWeight: "600" },

  listContent: { paddingHorizontal: 12, paddingBottom: 20 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  col: { width: "48%" }, // each item takes ~48% for 2-column grid
});
