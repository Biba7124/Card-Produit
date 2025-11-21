import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

export default function Cart({ items = [], onBack, onRemove }) {
  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>Panier ({items.length})</Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{item.title}</Text>
              <Text style={styles.itemPrice}>{item.price}</Text>
            </View>
            <TouchableOpacity onPress={() => onRemove(index)} style={styles.removeBtn}>
              <Text style={styles.removeText}>Supprimer</Text>
            </TouchableOpacity>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        contentContainerStyle={styles.listContent} // paddingBottom ajouté ici
      />

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => onBack?.()}
          hitSlop={{ top: 12, left: 12, right: 12, bottom: 12 }}
          style={styles.backBtn}
        >
          <Text style={styles.backText}>Retour</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.checkout}>
          <Text style={styles.checkoutText}>Passer la commande</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f2f2f2' },
  header: { padding: 16 },
  title: { fontWeight: '700', fontSize: 18 },

  listContent: { padding: 16, paddingBottom: 110 }, // espace pour footer

  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 12, borderRadius: 8 },
  itemTitle: { fontWeight: '700' },
  itemPrice: { color: '#2a9d8f' },
  removeBtn: { paddingHorizontal: 10, paddingVertical: 6, backgroundColor: '#ff4d4f', borderRadius: 6 },
  removeText: { color: '#fff' },

  footer: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 10,
  },
  backBtn: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  backText: { color: '#007bff', fontWeight: '700' },

  checkout: { backgroundColor: '#007bff', paddingVertical: 12, paddingHorizontal: 18, borderRadius: 8 },
  checkoutText: { color: '#fff', fontWeight: '700' },
});
