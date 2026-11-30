import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from "react-native";
import JogoDaVelha from "./src/components/JogoDaVelha";

const perfis = [
  { id: "1", nome: "Gustavo Reis", profissao: "Estudante de ADS", foto: "https://i.pravatar.cc/300?img=12" },
  { id: "2", nome: "Ana Souza", profissao: "Designer", foto: "https://i.pravatar.cc/300?img=47" },
  { id: "3", nome: "Lucas Lima", profissao: "Desenvolvedor", foto: "https://i.pravatar.cc/300?img=13" },
];

function CartaoPerfil({ perfil }) {
  const [nome, setNome] = useState(perfil.nome);
  const [seguindo, setSeguindo] = useState(false);
  return <View style={styles.cartao}>
    <Image source={{ uri: perfil.foto }} style={styles.avatar} />
    <Text style={styles.nome}>{nome}</Text>
    <Text style={styles.profissao}>{perfil.profissao}</Text>
    <TouchableOpacity style={[styles.botao, seguindo && styles.botaoDesativado]} onPress={() => setSeguindo(v => !v)}>
      <Text style={styles.textoBotao}>{seguindo ? "Já seguindo" : "Seguir"}</Text>
    </TouchableOpacity>
    <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Alterar nome..." />
  </View>;
}

export default function App() {
  return <ScrollView contentContainerStyle={styles.container}>
    <Text style={styles.titulo}>Cartões de Perfil</Text>
    {perfis.map(perfil => <CartaoPerfil key={perfil.id} perfil={perfil} />)}
    <Text style={styles.titulo}>Desafio: Jogo da Velha</Text>
    <JogoDaVelha />
  </ScrollView>;
}
const styles = StyleSheet.create({
  container:{flexGrow:1,backgroundColor:"#F5F5F5",alignItems:"center",paddingVertical:40,paddingHorizontal:20},
  titulo:{fontSize:24,fontWeight:"bold",color:"#14325A",marginVertical:18},
  cartao:{backgroundColor:"#FFF",padding:24,borderRadius:15,alignItems:"center",width:"100%",maxWidth:360,marginBottom:18,elevation:4},
  avatar:{width:120,height:120,borderRadius:60,marginBottom:14},
  nome:{fontSize:22,fontWeight:"bold",color:"#14325A"},
  profissao:{fontSize:16,color:"#505050",marginBottom:18},
  botao:{backgroundColor:"#0064A0",paddingVertical:10,paddingHorizontal:30,borderRadius:8,marginBottom:16},
  botaoDesativado:{backgroundColor:"#808080"},
  textoBotao:{color:"#FFF",fontWeight:"bold",fontSize:16},
  input:{width:"100%",borderWidth:1,borderColor:"#CCC",borderRadius:8,padding:10,textAlign:"center"}
});