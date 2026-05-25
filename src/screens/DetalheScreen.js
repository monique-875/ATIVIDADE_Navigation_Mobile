// TODO: estilizar esta tela com as cores e identidade visual do seu tema
// TODO: importar useState — adicione a linha abaixo no topo:
import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// Dados de fallback — usados enquanto a navegacao nao estiver configurada
const jogoMock = {
  titulo: "The Legend of Zelda: Breath of the Wild",
  genero: "Aventura / Mundo Aberto",
  plataforma: "Nintendo Switch",
  nota: "10/10",
  sinopse:
    "Explore um vasto mundo aberto em Hyrule. Resolva puzzles, enfrente inimigos e descubra segredos em uma das aventuras mais aclamadas da historia dos games.",
};

// TODO: adicionar { route, navigation } como parametros quando a navegacao estiver configurada
// Os dados chegam via route.params quando o usuario toca em um jogo na HomeScreen
export default function DetalheScreen({ route, navigation }) {
  // Defina os parâmetros de rota, pegando todos os campos presentes no objeto JOGOS definido na HomeScreen
  const { titulo, genero, plataforma, nota, sinopse } =
    route.params ?? jogoMock;

  // TODO: estado booleano para controlar se o jogo foi salvo na lista
  const [isSalvo, setIsSalvo] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.heroIcone}>
            <Text style={styles.heroIconeTexto}>{titulo[0]}</Text>
          </View>
          <Text style={styles.heroTitulo}>{titulo}</Text>
          <Text style={styles.heroSubtitulo}>{genero}</Text>
          <View style={styles.heroMeta}>
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Plataforma</Text>
              <Text style={styles.metaValor}>{plataforma}</Text>
            </View>
            <View style={styles.metaSeparador} />
            <View style={styles.metaItem}>
              <Text style={styles.metaLabel}>Nota</Text>
              <Text style={styles.metaValor}>{nota}</Text>
            </View>
          </View>
        </View>

        <View style={styles.secao}>
          <Text style={styles.secaoTitulo}>Sinopse</Text>
          <Text style={styles.detalheTexto}>{sinopse}</Text>
        </View>

        {/* TODO: quando implementar o estado isSalvo, use:
            onPress={() => setIsSalvo(prev => !prev)}
            style={[styles.botao, isSalvo && styles.botaoAtivo]}
            texto: isSalvo ? 'Remover da Lista' : 'Adicionar a Lista' */} 
        <TouchableOpacity
          onPress={() => setIsSalvo((prev) => !prev)}
          style={[styles.botao, isSalvo && styles.botaoAtivo]}
        >
          <Text style={styles.botaoTexto}>
            {" "}
            {isSalvo ? "Remover da Lista" : "Adicionar a Lista"}{" "}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// TODO: estilizar com as cores e identidade visual do seu tema
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D1117", // fundo gamer escuro
  },

  hero: {
    backgroundColor: "#111827",
    alignItems: "center",
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderBottomWidth: 3,
    borderBottomColor: "#FFD60A", // amarelo destaque
  },

  heroIcone: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: "#1E3A8A", // azul gamer
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    borderWidth: 3,
    borderColor: "#FF3B30", // vermelho neon
    shadowColor: "#FF3B30",
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },

  heroIconeTexto: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#FFD60A", // amarelo vibrante
  },

  heroTitulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  heroSubtitulo: {
    fontSize: 14,
    color: "#93C5FD", // azul claro
    marginBottom: 16,
  },

  heroMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: "#2563EB",
  },

  metaItem: {
    alignItems: "center",
  },

  metaLabel: {
    fontSize: 11,
    color: "#FFD60A",
    marginBottom: 2,
    textTransform: "uppercase",
  },

  metaValor: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  metaSeparador: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  secao: {
    margin: 16,
    backgroundColor: "#161B22",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#1D4ED8",
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  secaoTitulo: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFD60A",
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  detalheTexto: {
    fontSize: 14,
    color: "#E5E7EB",
    lineHeight: 22,
  },

  botao: {
    margin: 16,
    marginTop: 4,
    backgroundColor: "#DC2626", // vermelho gamer
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 32,
    borderWidth: 2,
    borderColor: "#FFD60A",
    shadowColor: "#DC2626",
    shadowOpacity: 0.6,
    shadowRadius: 8,
    elevation: 8,
  },

  botaoAtivo: {
    backgroundColor: "#2563EB", // azul quando ativo
    borderColor: "#FFD60A",
  },

  botaoTexto: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#FFFFFF",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
});
