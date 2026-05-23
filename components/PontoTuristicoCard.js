import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons'; // <--- Importe Ionicons
import { useFavorites } from '../context/FavoritesContext'; // <--- Importe useFavorites

// ──────────────────────────────────────────────────────────────────
//  PontoTuristicoCard
//
//  Props:
//   · nome       (string)   – Nome do ponto turístico
//   · descricao  (string)   – Descrição curta
//   · categoria  (string)   – Ex.: "Natureza", "Cultura", "Arte"
//   · avaliacao  (number)   – Nota de 0 a 5
//   · imagem     (string)   – URL da imagem
//   · onPress    (function) – Callback ao tocar no card (opcional)
// ──────────────────────────────────────────────────────────────────

const CATEGORIA_CORES = {
  Natureza: '#2D6A4F',
  Cultura:  '#5C4033',
  Arte:     '#5A189A',
  Lazer:    '#0077B6',
  História: '#B5451B',
  Parque:   '#386641',
};

function Estrelas({ nota }) {
  const cheia    = Math.floor(nota);
  const meia     = nota - cheia >= 0.5 ? 1 : 0;
  const vazia    = 5 - cheia - meia;

  return (
    <View style={styles.estrelasRow}>
      {Array(cheia).fill('★').map((s, i) => (
        <Text key={`c${i}`} style={styles.estrelaCheiaTexto}>{s}</Text>
      ))}
      {meia === 1 && (
        <Text style={styles.estrelaMeiaTexto}>★</Text>
      )}
      {Array(vazia).fill('☆').map((s, i) => (
        <Text key={`v${i}`} style={styles.estrelaVaziaTexto}>{s}</Text>
      ))}
      <Text style={styles.notaTexto}> {nota.toFixed(1)}</Text>
    </View>
  );
}

export default function PontoTuristicoCard({
  nome       = 'Ponto Turístico',
  descricao  = '',
  categoria  = 'Lazer',
  avaliacao  = 0,
  imagem     = null,
  onPress    = null,
}) {
  const corCategoria = CATEGORIA_CORES[categoria] ?? '#2D6A4F';
  const [imageError, setImageError] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={onPress ? 0.75 : 1}
      disabled={!onPress}
    >
      {/* Imagem */}
      {imagem && !imageError ? (
        <Image
          source={{ uri: imagem }}
          style={styles.imagem}
          resizeMode="cover"
          onError={() => setImageError(true)}
        />
      ) : (
        <View style={[styles.imagem, styles.imagemPlaceholder]}>
          <Text style={styles.imagemPlaceholderTexto}>📸</Text>
        </View>
      )}

      {/* Badge de categoria */}
      <View style={[styles.categoriaBadge, { backgroundColor: corCategoria }]}>
        <Text style={styles.categoriaTexto}>{categoria}</Text>
      </View>

      {/* Conteúdo textual */}
      <View style={styles.conteudo}>
        <Text style={styles.nome} numberOfLines={1}>{nome}</Text>
        <Estrelas nota={avaliacao} />
        <Text style={styles.descricao} numberOfLines={2}>{descricao}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  imagem: {
    width: '100%',
    height: 180,
    backgroundColor: '#D8F3DC',
  },
  imagemPlaceholder: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagemPlaceholderTexto: {
    fontSize: 48,
  },
  categoriaBadge: {
    position: 'absolute',
    top: 12,
    right: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoriaTexto: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  conteudo: {
    padding: 14,
  },
  nome: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1B4332',
    marginBottom: 4,
  },
  estrelasRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  estrelaCheiaTexto: {
    color: '#F4A261',
    fontSize: 14,
  },
  estrelaMeiaTexto: {
    color: '#F4A261',
    fontSize: 14,
    opacity: 0.6,
  },
  estrelaVaziaTexto: {
    color: '#CCC',
    fontSize: 14,
  },
  notaTexto: {
    fontSize: 12,
    color: '#555',
    marginLeft: 2,
  },
  descricao: {
    fontSize: 13,
    color: '#555',
    lineHeight: 19,
  },
});
