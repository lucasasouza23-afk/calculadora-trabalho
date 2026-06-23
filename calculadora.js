import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function App() {
  const [valor, setValor] = useState("");

  const handlePress = (item) => {
    setValor(valor + item);
  };

  const calcular = () => {
    try {
      let expressao = valor
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

      const resultado = eval(expressao);
      setValor(String(resultado));
    } catch {
      setValor("Erro");
    }
  };

  const limpar = () => setValor("");
  const deletar = () => setValor(valor.slice(0, -1));

  const botoes = [
    ["AC", "DEL", "÷"],
    ["7", "8", "9", "×"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="]
  ];

  return (
    <View style={styles.container}>
      <View style={styles.display}>
        <Text style={styles.texto}>{valor || "0"}</Text>
      </View>

      {botoes.map((linha, i) => (
        <View key={i} style={styles.linha}>
          {linha.map((item) => (
            <TouchableOpacity
              key={item}
              style={styles.botao}
              onPress={() => {
                if (item === "AC") limpar();
                else if (item === "DEL") deletar();
                else if (item === "=") calcular();
                else handlePress(item);
              }}
            >
              <Text style={styles.botaoTexto}>{item}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );
}