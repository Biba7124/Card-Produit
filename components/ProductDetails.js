import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

export default function ProductDetails({ product, onBack, onAddToCart, onOpenCart }) {
  if (!product) return null;
  const imageSource = typeof product.image === 'number' ? product.image : { uri: product.image };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <View />{/* placeholder to keep space on left */}
        <TouchableOpacity onPress={() => onOpenCart?.()} hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}>
          <Text style={styles.link}>Panier</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.wrap}>
        <View style={styles.card}>
          <Image source={imageSource} style={styles.image} resizeMode="contain" />
          <View style={styles.body}>
            <View style={styles.row}>
              <Text style={styles.title}>{product.title}</Text>
              <Text style={styles.price}>{product.price}</Text>
            </View>

            <Text style={styles.description}>{product.description}</Text>

            <TouchableOpacity
              style={[styles.button, !product.inStock && styles.preorderButton]}
              onPress={() => onAddToCart?.(product)}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>{product.inStock ? 'Ajouter au panier' : 'Précommander'}</Text>
            </TouchableOpacity>
          </View>
        </View>
        {/* espace pour que le contenu ne soit pas caché par le footer */}
        <View style={{ height: 90 }} />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity onPress={() => onBack?.()} hitSlop={{ top: 14, left: 14, right: 14, bottom: 14 }} style={styles.backBtn}>
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { width: '100%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  link: { color: '#007bff', fontWeight: '600', padding: 8 },

  wrap: { paddingHorizontal: 16, alignItems: 'center' },
  card: {
    width: '100%',
    maxWidth: 520,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
  },
  image: { width: '100%', height: 240, backgroundColor: '#eee' },
  body: { padding: 14 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  title: { fontSize: 18, fontWeight: '700' },
  price: { fontSize: 16, fontWeight: '700', color: '#2a9d8f' },
  description: { fontSize: 14, color: '#444', marginBottom: 14 },
  button: { backgroundColor: '#007bff', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  preorderButton: { backgroundColor: '#ff8c00' },
  buttonText: { color: '#fff', fontWeight: '700' },

  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 16,
    alignItems: 'center',
    zIndex: 10,
  },
  backBtn: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 28,
    borderRadius: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  backText: { color: '#007bff', fontWeight: '700' },
});
