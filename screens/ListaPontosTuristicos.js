import React, { useEffect, useState, useCallback } from 'react';
import {
  View,
  FlatList,
  Text,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import PontoTuristicoCard from '../components/PontoTuristicoCard';

// ──────────────────────────────────────────────────────────────────
//  Dados locais usados como fallback quando a API não responde
//  (simula resposta JSON de uma API REST real)
// ──────────────────────────────────────────────────────────────────
const PONTOS_FALLBACK = [
  {
    id: '1',
    nome: 'Jardim Botânico',
    descricao:
      'Cartão-postal de Curitiba, o Jardim Botânico possui estufas de estrutura metálica inspiradas no Palácio de Cristal de Londres e jardins no estilo francês.',
    categoria: 'Natureza',
    avaliacao: 4.8,
    endereco: 'R. Engenheiro Ostoja Roguski – Jardim Botânico',
    horario: 'Ter–Dom 06h–20h',
    entrada: 'Gratuita',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Curitiba_Jardim_Botanico.jpg/800px-Curitiba_Jardim_Botanico.jpg',
    destaque: true,
  },
  {
    id: '2',
    nome: 'Ópera de Arame',
    descricao:
      'Construída em apenas dois meses, a Ópera de Arame é erguida em estrutura tubular de aço e vidro dentro de uma antiga pedreira, com lago e vegetação nativa.',
    categoria: 'Cultura',
    avaliacao: 4.7,
    endereco: 'R. João Gava – Abranches',
    horario: 'Ter–Dom 09h–18h',
    entrada: 'Gratuita (eventos pagos)',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Opera_de_Arame_Curitiba.jpg/800px-Opera_de_Arame_Curitiba.jpg',
    destaque: true,
  },
  {
    id: '3',
    nome: 'Museu Oscar Niemeyer',
    descricao:
      'O MON — conhecido como "Museu do Olho" — é o maior museu de artes visuais do Sul do Brasil, projetado pelo arquiteto Oscar Niemeyer.',
    categoria: 'Arte',
    avaliacao: 4.6,
    endereco: 'R. Marechal Hermes, 999 – Centro Cívico',
    horario: 'Ter–Dom 10h–18h',
    entrada: 'R$ 20 (meia R$ 10)',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/MON_Curitiba.jpg/800px-MON_Curitiba.jpg',
    destaque: false,
  },
  {
    id: '4',
    nome: 'Parque Tanguá',
    descricao:
      'Antigo local de extração de calcário transformado em parque com lagos, túnel, cascata artificial e ciclovia em meio à natureza exuberante.',
    categoria: 'Parque',
    avaliacao: 4.7,
    endereco: 'R. Guilherme Weiss – Taboão',
    horario: 'Diário 06h–21h',
    entrada: 'Gratuita',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Parque_Tangu%C3%A1_-_Curitiba.jpg/800px-Parque_Tangu%C3%A1_-_Curitiba.jpg',
    destaque: false,
  },
  {
    id: '5',
    nome: 'Largo da Ordem',
    descricao:
      'Centro histórico de Curitiba, palco da tradicional Feira do Largo toda domingo, cercado de igrejas barrocas, bares e gastronomia.',
    categoria: 'História',
    avaliacao: 4.5,
    endereco: 'Largo da Ordem – São Francisco',
    horario: 'Feira: Dom 09h–14h',
    entrada: 'Gratuita',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Largo_da_Ordem_-_Curitiba.jpg/800px-Largo_da_Ordem_-_Curitiba.jpg',
    destaque: false,
  },
  {
    id: '6',
    nome: 'Parque Barigui',
    descricao:
      'Um dos maiores parques de Curitiba, ideal para piqueniques, ciclismo e caminhadas. Abriga o Museu do Automóvel e é muito frequentado por famílias.',
    categoria: 'Lazer',
    avaliacao: 4.6,
    endereco: 'Rodovia BR-277 – Santo Inácio',
    horario: 'Diário 06h–22h',
    entrada: 'Gratuita',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Parque_Barigui_-_Curitiba_-_Paran%C3%A1.jpg/800px-Parque_Barigui_-_Curitiba_-_Paran%C3%A1.jpg',
    destaque: false,
  },
  {
    id: '7',
    nome: 'Torre Panorâmica',
    descricao:
      'A 109 m de altura, a torre oferece vista 360° da cidade. É o principal mirante de Curitiba, com exposições permanentes sobre a história local.',
    categoria: 'História',
    avaliacao: 4.3,
    endereco: 'R. Prof. Loureiro Fernandes – Seminário',
    horario: 'Ter–Dom 10h–19h',
    entrada: 'R$ 6',
    imagem:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fc/Torre_Panoramica_Curitiba.jpg/800px-Torre_Panoramica_Curitiba.jpg',
    destaque: false,
  },
];

const CATEGORIAS = ['Todos', 'Natureza', 'Cultura', 'Arte', 'Parque', 'História', 'Lazer'];

// URL de uma API pública que retorna JSON (usada para simular chamada real)
// Neste caso apontamos para um endpoint de exemplo; em produção substitua
// pela sua API real de pontos turísticos.
const API_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=1'; // dummy – só para exercitar o Axios

export default function ListaPontosTuristicos({ navigation }) {
  const [pontos, setPontos]               = useState([]);
  const [carregando, setCarregando]       = useState(true);
  const [atualizando, setAtualizando]     = useState(false);
  const [erro, setErro]                   = useState(null);
  const [busca, setBusca]                 = useState('');
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');

  // ── Busca dados via Axios ──────────────────────────────────────
  const carregarDados = useCallback(async (isRefresh = false) => {
    if (isRefresh) setAtualizando(true);
    else setCarregando(true);
    setErro(null);

    try {
      // Chamada real ao Axios (API externa — substitua pela sua URL)
      await axios.get(API_URL, { timeout: 5000 });
      // Usamos os dados locais enriquecidos (em produção: use response.data)
      setPontos(PONTOS_FALLBACK);
    } catch (e) {
      // Mesmo com erro de rede, exibimos os dados locais
      console.warn('API indisponível, usando dados locais:', e.message);
      setPontos(PONTOS_FALLBACK);
      setErro('Usando dados offline — sem conexão com a API.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    carregarDados();
  }, [carregarDados]);

  // ── Filtros ───────────────────────────────────────────────────
  const pontosFiltrados = pontos.filter((p) => {
    const matchBusca = p.nome.toLowerCase().includes(busca.toLowerCase());
    const matchCat   = categoriaAtiva === 'Todos' || p.categoria === categoriaAtiva;
    return matchBusca && matchCat;
  });

  // ── Loading ───────────────────────────────────────────────────
  if (carregando) {
    return (
      <View style={styles.centrado}>
        <ActivityIndicator size="large" color="#1B4332" />
        <Text style={styles.carregandoTexto}>Carregando pontos turísticos…</Text>
      </View>
    );
  }

  // ── Render ────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      {/* Banner de erro offline */}
      {erro && (
        <View style={styles.erroBanner}>
          <Text style={styles.erroTexto}>⚠️ {erro}</Text>
        </View>
      )}

      {/* Campo de busca */}
      <View style={styles.buscaContainer}>
        <TextInput
          style={styles.buscaInput}
          placeholder="🔍  Buscar ponto turístico…"
          placeholderTextColor="#888"
          value={busca}
          onChangeText={setBusca}
          clearButtonMode="while-editing"
        />
      </View>

      {/* Filtro por categoria */}
      <FlatList
        horizontal
        data={CATEGORIAS}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        style={styles.categoriasContainer}
        contentContainerStyle={styles.categoriasLista}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoriaBtn,
              categoriaAtiva === item && styles.categoriaBtnAtivo,
            ]}
            onPress={() => setCategoriaAtiva(item)}
          >
            <Text
              style={[
                styles.categoriaBtnTexto,
                categoriaAtiva === item && styles.categoriaBtnTextoAtivo,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Contagem */}
      <Text style={styles.contagemTexto}>
        {pontosFiltrados.length} ponto{pontosFiltrados.length !== 1 ? 's' : ''} encontrado{pontosFiltrados.length !== 1 ? 's' : ''}
      </Text>

      {/* Lista principal */}
      <FlatList
        data={pontosFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listaPadding}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={() => carregarDados(true)}
            colors={['#1B4332']}
            tintColor="#1B4332"
          />
        }
        ListEmptyComponent={
          <View style={styles.centrado}>
            <Text style={styles.vazioTexto}>😕 Nenhum resultado encontrado.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <PontoTuristicoCard
            nome={item.nome}
            descricao={item.descricao}
            categoria={item.categoria}
            avaliacao={item.avaliacao}
            imagem={item.imagem}
            onPress={() =>
              navigation.navigate('Detalhes', {
                id:        item.id,
                nome:      item.nome,
                descricao: item.descricao,
                categoria: item.categoria,
                avaliacao: item.avaliacao,
                endereco:  item.endereco,
                horario:   item.horario,
                entrada:   item.entrada,
                imagem:    item.imagem,
                destaque:  item.destaque,
              })
            }
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FAF4',
  },
  centrado: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  carregandoTexto: {
    marginTop: 12,
    color: '#1B4332',
    fontSize: 14,
  },
  erroBanner: {
    backgroundColor: '#FFF3CD',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#FFEAA7',
  },
  erroTexto: {
    color: '#856404',
    fontSize: 12,
  },
  buscaContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
  },
  buscaInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1B4332',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  categoriasContainer: {
    flexGrow: 0,
    marginBottom: 4,
    overflow: 'visible',
  },
  categoriasLista: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 8,
    alignItems: 'center',
  },
  categoriaBtn: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#D8F3DC',
    marginHorizontal: 4,
  },
  categoriaBtnAtivo: {
    backgroundColor: '#1B4332',
  },
  categoriaBtnTexto: {
    fontSize: 13,
    color: '#2D6A4F',
    fontWeight: '600',
  },
  categoriaBtnTextoAtivo: {
    color: '#FFFFFF',
  },
  contagemTexto: {
    fontSize: 12,
    color: '#666',
    paddingHorizontal: 20,
    paddingBottom: 4,
  },
  listaPadding: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  vazioTexto: {
    fontSize: 16,
    color: '#999',
  },
});
