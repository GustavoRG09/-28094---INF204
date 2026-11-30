import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function JogoDaVelha() {
  const [tabuleiro, setTabuleiro] = useState(Array(9).fill(null));
  const [vez, setVez] = useState("X");
  const vencedor = calcularVencedor(tabuleiro);
  function jogar(indice) {
    if (tabuleiro[indice] || vencedor) return;
    const novo = [...tabuleiro]; novo[indice] = vez;
    setTabuleiro(novo); setVez(vez === "X" ? "O" : "X");
  }
  function reiniciar() { setTabuleiro(Array(9).fill(null)); setVez("X"); }
  return <View style={s.area}>
    <Text style={s.info}>{vencedor ? `Vencedor: ${vencedor}` : `Vez de: ${vez}`}</Text>
    <View style={s.tabuleiro}>{tabuleiro.map((valor, i) => <TouchableOpacity key={i} style={s.celula} onPress={() => jogar(i)}><Text style={s.marca}>{valor}</Text></TouchableOpacity>)}</View>
    <TouchableOpacity style={s.reset} onPress={reiniciar}><Text style={{color:"#FFF"}}>Reiniciar</Text></TouchableOpacity>
  </View>;
}
function calcularVencedor(t) {
  const linhas=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (const [a,b,c] of linhas) if (t[a] && t[a]===t[b] && t[a]===t[c]) return t[a];
  return null;
}
const s=StyleSheet.create({area:{alignItems:"center",marginBottom:30},info:{fontSize:18,marginBottom:10},tabuleiro:{width:240,height:240,flexDirection:"row",flexWrap:"wrap"},celula:{width:"33.33%",height:80,borderWidth:1,borderColor:"#14325A",alignItems:"center",justifyContent:"center"},marca:{fontSize:32,fontWeight:"bold"},reset:{backgroundColor:"#0064A0",padding:12,borderRadius:8,marginTop:12}});
