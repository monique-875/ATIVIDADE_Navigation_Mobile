// TODO: estilizar esta tela com as cores e identidade visual do seu tema
// TODO: importar useState e useEffect — adicione a linha abaixo no topo:
// import { useState, useEffect } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// TODO: substituir pelos jogos que voce escolheu
const jogos = [
  {
    id: "1",
    titulo: "The Legend of Zelda: Breath of the Wild",
    genero: "Aventura / Mundo Aberto",
    plataforma: "Nintendo Switch",
    nota: "10/10",
    sinopse:
      "Explore um vasto mundo aberto em Hyrule. Resolva puzzles, enfrente inimigos e descubra segredos em uma das aventuras mais aclamadas da historia dos games.",
  },
  {
    id: "2",
    titulo: "Red Dead Redemption 2",
    genero: "Acao / Mundo Aberto",
    plataforma: "PS4 / Xbox / PC",
    nota: "10/10",
    sinopse:
      "Uma epica historia sobre a vida fora da lei no coracao da America. Viva a aventura de Arthur Morgan no velho oeste em um mundo detalhado e imersivo.",
  },
  {
    id: "3",
    titulo: "God of War",
    genero: "Acao / Aventura",
    plataforma: "PS4 / PC",
    nota: "10/10",
    sinopse:
      "Kratos e seu filho Atreus embarcam em uma jornada pelos Nove Reinos da mitologia nordica. Um dos jogos mais premiados de sua geracao.",
  },
  {
    id: "4",
    titulo: "Hollow Knight",
    genero: "Metroidvania / Plataforma",
    plataforma: "PC / Switch / PS4",
    nota: "9/10",
    sinopse:
      "Explore um vasto reino subterraneo habitado por insetos. Um desafio preciso e belo, com um mundo imenso para descobrir.",
  },
  {
    id: "5",
    titulo: "Celeste",
    genero: "Plataforma / Indie",
    plataforma: "PC / Switch / PS4",
    nota: "9/10",
    sinopse:
      "Ajude Madeline a sobreviver sua viagem interior pela montanha Celeste. Um platformer desafiador com uma historia tocante sobre superacao.",
  },
  {
    id: "6",
    titulo: "Stardew Valley",
    genero: "Simulacao / RPG",
    plataforma: "PC / Switch / Mobile",
    nota: "9/10",
    sinopse:
      "Herde a fazenda do seu avo e comece uma nova vida. Plante, colete, construa relacionamentos e explore cavernas neste mundo relaxante.",
  },
];

// TODO: adicionar { navigation } como parametro quando a navegacao estiver configurada
export default function HomeScreen({ navigation }) {
  // TODO: estado para o texto digitado na busca
  const [busca, setBusca] = useState("");

  // TODO: estado com os jogos exibidos na lista — inicia com todos
  const [jogosFiltrados, setJogosFiltrados] = useState(jogos);

  // TODO: filtrar os jogos sempre que o valor de 'busca' mudar
  useEffect(() => {
    const resultado = jogos.filter((jogo) =>
      jogo.titulo.toLowerCase().includes(busca.toLowerCase()),
    );
    setJogosFiltrados(resultado);
  }, [busca]);

  function renderItem({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        // TODO: implementar onPress com navigation.navigate passando os dados do jogo
        onPress={() => navigation.navigate("Detalhe", { ...item })}
      >
        <View style={styles.cardIcone}>
          {/* TODO: substituir pela inicial do titulo ou outro elemento do seu tema */}
          <Text style={styles.cardIconeTexto}>{item.titulo[0]}</Text>
        </View>
        <View style={styles.cardInfo}>
          {/* TODO: substituir pelos campos do seu tema */}
          <Text style={styles.cardTitulo}>{item.titulo}</Text>
          <Text style={styles.cardSubtitulo}>{item.genero}</Text>
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* TODO: colocar o nome do seu app e subtitulo */}
        <Text style={styles.headerTitulo}>Catalogo de jogos</Text>
        <Text style={styles.headerSubtitulo}>
          Selecione um jogo para saber mais sobre ele 😊
        </Text>
      </View>

      {/* Campo de busca — TODO: adicionar value={busca} e onChangeText={setBusca} */}
      <View style={styles.buscaContainer}>
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar jogo..."
          placeholderTextColor="#999"
          value={busca}
          onChangeText={setBusca}
        />
      </View>

      {/* TODO: trocar data={jogos} por data={jogosFiltrados} apos implementar o estado */}
      <FlatList
        data={jogosFiltrados}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.lista}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

// TODO: estilizar com as cores e identidade visual do seu tema
const styles = StyleSheet.create({
  buscaContainer: {
    backgroundColor: "#111827",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#2563EB",
  },

  buscaInput: {
    backgroundColor: "#1F2937",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#FFD60A",
  },

  container: {
    flex: 1,
    backgroundColor: "#0D1117",
  },

  header: {
    backgroundColor: "#111827",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 3,
    borderBottomColor: "#FF3B30",
  },

  headerTitulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FFD60A",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  headerSubtitulo: {
    fontSize: 13,
    color: "#93C5FD",
    marginTop: 4,
  },

  lista: {
    padding: 16,
    gap: 14,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161B22",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2563EB",

    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },

  cardIcone: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#1E3A8A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    borderWidth: 2,
    borderColor: "#FF3B30",
  },

  cardIconeTexto: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFD60A",
  },

  cardInfo: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },

  cardSubtitulo: {
    fontSize: 13,
    color: "#93C5FD",
  },
});
