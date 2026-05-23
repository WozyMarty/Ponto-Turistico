import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { View, Text, StyleSheet } from 'react-native';

import ListaPontosTuristicos from './screens/ListaPontosTuristicos';
import DetalhesPontoTuristico from './screens/DetalhesPontoTuristico';
import PontoTuristicoCard from './components/PontoTuristicoCard';

import { FavoritesProvider } from './context/FavoritesContext';

const Stack = createNativeStackNavigator();

// ──────────────────────────────────────────────
//  Exemplo de uso direto do PontoTuristicoCard
//  (demonstração de props variadas)
// ──────────────────────────────────────────────
export function ExemploCards() {
  return (
    <View style={styles.exemploContainer}>
      <Text style={styles.exemploTitulo}>Destaques</Text>

      <PontoTuristicoCard
        nome="Jardim Botânico"
        descricao="Ícone de Curitiba com estufas de ferro e jardins franceses."
        categoria="Natureza"
        avaliacao={4.8}
        imagem="https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Curitiba_Jardim_Botanico.jpg/800px-Curitiba_Jardim_Botanico.jpg"
      />

      <PontoTuristicoCard
        nome="Ópera de Arame"
        descricao="Teatro único construído em arame e vidro dentro de uma antiga pedreira."
        categoria="Cultura"
        avaliacao={4.7}
        imagem="https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Opera_de_Arame_Curitiba.jpg/800px-Opera_de_Arame_Curitiba.jpg"
      />

      <PontoTuristicoCard
        nome="Museu Oscar Niemeyer"
        descricao="O famoso 'Museu do Olho', referência da arquitetura brasileira contemporânea."
        categoria="Arte"
        avaliacao={4.6}
        imagem="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MON_Curitiba.jpg/800px-MON_Curitiba.jpg"
      />
    </View>
  );
}

// ──────────────────────────────────────────────
//  Navegação principal
// ──────────────────────────────────────────────
export default function App() {
  return (
    <FavoritesProvider>
      <NavigationContainer>
        <StatusBar style="light" backgroundColor="#1B4332" />

        <Stack.Navigator
          initialRouteName="Lista"
          screenOptions={{
            headerStyle: { backgroundColor: '#1B4332' },
            headerTintColor: '#D8F3DC',
            headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
            contentStyle: { backgroundColor: '#F0FAF4' },
            animation: 'slide_from_right',
          }}
        >
          <Stack.Screen
            name="Lista"
            component={ListaPontosTuristicos}
            options={{ title: '🌿 Curitiba Turismo' }}
          />
          <Stack.Screen
            name="Detalhes"
            component={DetalhesPontoTuristico}
            options={({ route }) => ({
              title: route.params?.nome ?? 'Detalhes',
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </FavoritesProvider>
  );
}

const styles = StyleSheet.create({
  exemploContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F0FAF4',
  },
  exemploTitulo: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1B4332',
    marginBottom: 12,
  },
});
