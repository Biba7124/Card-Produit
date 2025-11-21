import React, { useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Alert } from 'react-native';

export default function ProductCard({ product, onBuy, onPress, allowOutOfStockPurchase = false }) {
  if (!product) return null;

  const canBuy = product.inStock || allowOutOfStockPurchase;
  const buttonLabel = product.inStock ? 'Acheter' : (allowOutOfStockPurchase ? 'Indisponible' : 'Indisponible');

  const imageSource = typeof product.image === 'number' ? product.image : { uri: product.image };

  return (
    <TouchableOpacity activeOpacity={0.95} onPress={onPress} style={styles.touch}>
      <View style={styles.card}>
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="cover"
          onError={() => console.warn('Image failed to load for product', product.id)}
        />
        <View style={styles.body}>
          <View style={styles.row}>
            <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
            <Text style={styles.price}>{product.price}</Text>
          </View>

          <Text style={styles.description} numberOfLines={2}>{product.description}</Text>

          <TouchableOpacity
            style={[styles.button, !canBuy && styles.buttonDisabled]}
            onPress={() => canBuy && onBuy?.(product)}
            activeOpacity={0.8}
            disabled={!canBuy}
          >
            <Text style={styles.buttonText}>{buttonLabel}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touch: { width: '100%' },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 140,
    backgroundColor: '#eee',
  },
  body: { padding: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  title: { flex: 1, fontSize: 14, fontWeight: '700', color: '#000', marginRight: 8 },
  price: { fontSize: 14, fontWeight: '700', color: '#2a9d8f' },
  description: { fontSize: 12, color: '#444', marginBottom: 10 },

  button: { alignSelf: 'center', backgroundColor: '#007bff', paddingVertical: 8, paddingHorizontal: 18, borderRadius: 8 },
  buttonDisabled: { backgroundColor: '#ccc' },
  buttonText: { color: '#fff', fontWeight: '600' },
});
