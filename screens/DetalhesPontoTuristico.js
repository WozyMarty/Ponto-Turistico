import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
} from 'react-native';
import { useRoute } from '@react-navigation/native';

// ──────────────────────────────────────────────────────────────────
//  DetalhesPontoTuristico
//
//  Usa o hook `useRoute` para acessar os parâmetros passados pela
//  tela ListaPontosTuristicos via navigation.navigate('Detalhes', {...})
// ──────────────────────────────────────────────────────────────────

const CATEGORIA_CORES = {
  Natureza: '#2D6A4F',
  Cultura:  '#5C4033',
  Arte:     '#5A189A',
  Lazer:    '#0077B6',
  História: '#B5451B',
  Parque:   '#386641',
};

function InfoRow({ icone, label, valor }) {
  if (!valor) return null;
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoIcone}>{icone}</Text>
      <View style={styles.infoTextos}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValor}>{valor}</Text>
      </View>
    </View>
  );
}

function Estrelas({ nota }) {
  const total  = 5;
  const cheias = Math.round(nota);
  return (
    <View style={styles.estrelasRow}>
      {Array.from({ length: total }).map((_, i) => (
        <Text
          key={i}
          style={i < cheias ? styles.estrelaCheiaTexto : styles.estrelaVaziaTexto}
        >
          {i < cheias ? '★' : '☆'}
        </Text>
      ))}
      <Text style={styles.notaNumero}>{nota.toFixed(1)} / 5.0</Text>
    </View>
  );
}

export default function DetalhesPontoTuristico() {
  // ── useRoute para acessar parâmetros da navegação ──────────────
  const route = useRoute();
  const {
    nome      = 'Ponto Turístico',
    descricao = '',
    categoria = 'Lazer',
    avaliacao = 0,
    endereco  = '',
    horario   = '',
    entrada   = '',
    imagem    = null,
    destaque  = false,
  } = route.params ?? {};

  const corCategoria = CATEGORIA_CORES[categoria] ?? '#2D6A4F';

  // Abre o endereço no Google Maps
  const abrirMapa = () => {
    const query = encodeURIComponent(`${nome} Curitiba Paraná`);
    const url   = `https://www.google.com/maps/search/?api=1&query=${query}`;
    Linking.canOpenURL(url).then((suporte) => {
      if (suporte) Linking.openURL(url);
      else Alert.alert('Erro', 'Não foi possível abrir o mapa.');
    });
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Imagem principal */}
      {imagem ? (
        <Image source={{ uri: imagem }} style={styles.imagemHero} resizeMode="cover" />
      ) : (
        <View style={[styles.imagemHero, styles.imagemPlaceholder]}>
          <Text style={{ fontSize: 64 }}>🌎</Text>
        </View>
      )}

      {/* Badge de destaque */}
      {destaque && (
        <View style={styles.destaqueBadge}>
          <Text style={styles.destaqueTexto}>⭐ Destaque</Text>
        </View>
      )}

      {/* Corpo */}
      <View style={styles.corpo}>
        {/* Categoria */}
        <View style={[styles.categoriaPill, { backgroundColor: corCategoria }]}>
          <Text style={styles.categoriaTexto}>{categoria}</Text>
        </View>

        {/* Nome */}
        <Text style={styles.nome}>{nome}</Text>

        {/* Avaliação */}
        <Estrelas nota={avaliacao} />

        {/* Divisor */}
        <View style={styles.divisor} />

        {/* Descrição */}
        <Text style={styles.sectionTitulo}>Sobre o local</Text>
        <Text style={styles.descricao}>{descricao}</Text>

        {/* Divisor */}
        <View style={styles.divisor} />

        {/* Informações práticas */}
        <Text style={styles.sectionTitulo}>Informações práticas</Text>
        <View style={styles.infoCard}>
          <InfoRow icone="📍" label="Endereço"  valor={endereco} />
          <InfoRow icone="🕐" label="Horário"   valor={horario}  />
          <InfoRow icone="🎟️" label="Entrada"   valor={entrada}  />
        </View>

        {/* Botão — Abrir no Mapa */}
        <TouchableOpacity style={styles.botaoMapa} onPress={abrirMapa} activeOpacity={0.8}>
          <Text style={styles.botaoMapaTexto}>🗺️  Abrir no Google Maps</Text>
        </TouchableOpacity>

        {/* Parâmetros recebidos (debug visual — pode remover em produção) */}
        <View style={styles.debugCard}>
          <Text style={styles.debugTitulo}>📦 Parâmetros recebidos via useRoute</Text>
          <Text style={styles.debugTexto}>
            {JSON.stringify(
              { nome, categoria, avaliacao, endereco, horario, entrada, destaque },
              null,
              2
            )}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FAF4',
  },
  imagemHero: {
    width: '100%',
    height: 260,
    backgroundColor: '#D8F3DC',
  },
  imagemPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  destaqueBadge: {
    position: 'absolute',
    top: 220,
    right: 16,
    backgroundColor: '#F4A261',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
    elevation: 4,
  },
  destaqueTexto: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
  },
  corpo: {
    padding: 20,
  },
  categoriaPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginBottom: 10,
  },
  categoriaTexto: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  nome: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1B4332',
    marginBottom: 8,
    lineHeight: 32,
  },
  estrelasRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  estrelaCheiaTexto: {
    color: '#F4A261',
    fontSize: 18,
  },
  estrelaVaziaTexto: {
    color: '#CCC',
    fontSize: 18,
  },
  notaNumero: {
    marginLeft: 8,
    fontSize: 14,
    color: '#555',
    fontWeight: '600',
  },
  divisor: {
    height: 1,
    backgroundColor: '#D8F3DC',
    marginVertical: 16,
  },
  sectionTitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1B4332',
    marginBottom: 8,
  },
  descricao: {
    fontSize: 15,
    color: '#444',
    lineHeight: 23,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  infoIcone: {
    fontSize: 18,
    marginTop: 1,
  },
  infoTextos: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 11,
    color: '#888',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  infoValor: {
    fontSize: 14,
    color: '#222',
    marginTop: 1,
  },
  botaoMapa: {
    marginTop: 18,
    backgroundColor: '#1B4332',
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    elevation: 3,
  },
  botaoMapaTexto: {
    color: '#D8F3DC',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  debugCard: {
    marginTop: 24,
    backgroundColor: '#1e293b',
    borderRadius: 12,
    padding: 14,
  },
  debugTitulo: {
    color: '#94a3b8',
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  debugTexto: {
    color: '#7dd3a8',
    fontSize: 11,
    fontFamily: 'monospace',
    lineHeight: 17,
  },
});
