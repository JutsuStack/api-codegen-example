import { useState } from 'react';
import { Pressable, ScrollView, StatusBar, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ApiProvider, useGetCurrentUser, useGetProduct, useListProducts } from './src/api';
import { api, client, signIn } from './src/api/client';

/** Every request here goes through code generated from postman/dummyjson.postman_collection.json. */
export default function App() {
  return (
    <SafeAreaProvider>
      <ApiProvider client={client}>
        <StatusBar barStyle="dark-content" />
        <SafeAreaView style={styles.safe}>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>@jutsustack/api-codegen · React Native</Text>
            <Text style={styles.hint}>on fetch · swap in axios or react-native-fetch in src/api/client.ts</Text>
            <Login />
            <Product id={1} />
            <Product id={0} />
            <Products />
          </ScrollView>
        </SafeAreaView>
      </ApiProvider>
    </SafeAreaProvider>
  );
}

function Login() {
  const [password, setPassword] = useState('emilyspass');
  const [message, setMessage] = useState('');
  const [signedIn, setSignedIn] = useState(false);
  const submit = async () => {
    setMessage('…');
    try {
      const user = await signIn('emilys', password);
      setSignedIn(true);
      setMessage(`Welcome ${user.firstName} ${user.lastName}`);
    } catch (error) {
      // typed from the "Login - Invalid credentials" example
      const failure = api.auth.login.errorOf(error);
      setMessage(failure ? `${failure.status}: ${failure.data.message}` : String(error));
    }
  };
  return (
    <View style={styles.card}>
      <Text style={styles.h2}>POST /auth/login</Text>
      <TextInput testID="password" style={styles.input} value={password} onChangeText={setPassword} autoCapitalize="none" />
      <View style={styles.row}>
        <Pressable testID="login" style={styles.button} onPress={() => void submit()}>
          <Text style={styles.buttonText}>Log in</Text>
        </Pressable>
        <Pressable testID="login-bad" style={[styles.button, styles.secondary]} onPress={() => setPassword('wrong')}>
          <Text style={styles.buttonText}>Use wrong password</Text>
        </Pressable>
      </View>
      <Text testID="login-message">{message}</Text>
      {signedIn ? <Me /> : null}
    </View>
  );
}

function Me() {
  const me = useGetCurrentUser();
  return <Text testID="me">{me.data ? `GET /auth/me → ${me.data.email}` : me.status}</Text>;
}

function Product({ id }: { id: number }) {
  const product = useGetProduct({ params: { id } });
  const notFound = product.error ? api.products.getProduct.errorOf(product.error) : undefined;
  return (
    <View style={styles.card}>
      <Text style={styles.h2}>{`GET /products/${id}`}</Text>
      {product.data ? (
        <Text testID={`product-${id}`}>{`#${product.data.id} ${product.data.title} · $${product.data.price}`}</Text>
      ) : null}
      {notFound ? (
        <Text testID={`product-${id}-error`} style={styles.error}>{`${notFound.status}: ${notFound.data.message}`}</Text>
      ) : null}
      {product.status === 'loading' ? <Text>Loading…</Text> : null}
    </View>
  );
}

function Products() {
  const list = useListProducts({ query: { limit: 5, skip: 0 } });
  return (
    <View style={styles.card}>
      <Text style={styles.h2}>GET /products?limit=5</Text>
      {list.data?.products.map((p) => <Text key={p.id}>{`• ${p.title} — $${p.price}`}</Text>)}
      {list.data ? <Text style={styles.hint}>{`${list.data.total} products in total`}</Text> : <Text>{list.status}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#f6f7f9' },
  content: { padding: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#111' },
  hint: { color: '#666', marginBottom: 8 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 12, marginTop: 12, gap: 6 },
  h2: { fontWeight: '600', color: '#222' },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 6 },
  row: { flexDirection: 'row', gap: 8 },
  button: { backgroundColor: '#3b5bdb', borderRadius: 6, paddingHorizontal: 12, paddingVertical: 8 },
  secondary: { backgroundColor: '#868e96' },
  buttonText: { color: '#fff', fontWeight: '600' },
  error: { color: '#c0392b' },
});
