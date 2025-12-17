import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  incrementQuantity,
  decrementQuantity,
} from '../redux/cartSlice';
import { ShoppingCart, Plus, Minus } from 'lucide-react-native';

export default function ProductList({ navigation }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skip, setSkip] = useState(0);
  const [hasMore, setHasMore] = useState(true);

  const dispatch = useDispatch();
  const cart = useSelector(state => state.cart.items);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    if (loading || !hasMore) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=10&skip=${skip}`,
      );
      const data = await response.json();

      if (data.products.length > 0) {
        setProducts([...products, ...data.products]);
        setSkip(skip + 10);
      } else {
        setHasMore(false);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const renderProduct = ({ item }) => {
    const cartItem = cart.find(i => i.id === item.id);

    return (
      <View style={styles.card}>
        <Image source={{ uri: item.thumbnail }} style={styles.image} />

        <View style={styles.info}>
          <Text style={styles.name} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.price}>${item.price}</Text>
        </View>

        {cartItem ? (
          <View style={styles.counter}>
            <TouchableOpacity
              onPress={() => dispatch(decrementQuantity(item.id))}
            >
              <View style={styles.iconBtn}>
                <Minus color="black" size={18} />
              </View>
            </TouchableOpacity>
            <Text style={styles.qty}>{cartItem.quantity}</Text>
            <TouchableOpacity
              onPress={() => dispatch(incrementQuantity(item.id))}
            >
              <View style={styles.iconBtn}>
                <Plus color="black" size={18} />
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch(addToCart(item))}
          >
            <Text style={styles.buttonText}>Add</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={item => item.id.toString()}
        onEndReached={loadItems}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading ? (
            <ActivityIndicator
              size="large"
              color="#007AFF"
              style={{ margin: 20 }}
            />
          ) : null
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('Cart')}
      >
        <ShoppingCart color="white" />
        {cart.length > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {cart.reduce((sum, item) => sum + item.quantity, 0)}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  card: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    elevation: 3,
  },
  image: { width: 60, height: 60, borderRadius: 8, backgroundColor: '#eee' },
  info: { flex: 1, marginLeft: 15 },
  name: { fontSize: 16, fontWeight: '600', color: '#333' },
  price: { fontSize: 14, color: '#28a745', fontWeight: 'bold', marginTop: 4 },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  buttonText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  counter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    padding: 5,
  },
  iconBtn: { padding: 5 },
  qty: { fontSize: 14, fontWeight: 'bold', marginHorizontal: 8 },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#000',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -5,
    backgroundColor: '#ff3b30',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
});
