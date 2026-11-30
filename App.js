import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function UrnaEletronica() {
  const [votosA,setVotosA]=useState(0), [votosB,setVotosB]=useState(0), [votosC,setVotosC]=useState(0);
  const [nomeMesario,setNomeMesario]=useState("");
  const totalVotos=votosA+votosB+votosC;
  const zerarUrna=()=>{setVotosA(0);setVotosB(0);setVotosC(0);};
  const candidatos=[{id:"A",votos:votosA,atualizar:setVotosA},{id:"B",votos:votosB,atualizar:setVotosB},{id:"C",votos:votosC,atualizar:setVotosC}];
  return <ScrollView contentContainerStyle={s.container}>
    <Text style={s.titulo}>Simulador de Votação</Text>
    <TextInput style={s.input} placeholder="Nome do mesário" value={nomeMesario} onChangeText={setNomeMesario}/>
    <Text style={s.mesario}>Mesário atual: {nomeMesario || "Não informado"}</Text>
    {candidatos.map(c=><View key={c.id} style={s.card}>
      <Text style={s.nome}>Candidato {c.id}: {c.votos} votos</Text>
      <Text style={s.percentual}>{totalVotos===0?0:((c.votos/totalVotos)*100).toFixed(1)}% dos votos</Text>
      <TouchableOpacity style={s.botao} onPress={()=>c.atualizar(prev=>prev+1)}><Text style={s.texto}>Votar em {c.id}</Text></TouchableOpacity>
    </View>)}
    <View style={s.rodape}><Text style={s.total}>Total de Votos: {totalVotos}</Text>
      <TouchableOpacity style={s.zerar} onPress={zerarUrna}><Text style={s.texto}>Zerar Urna</Text></TouchableOpacity>
    </View>
  </ScrollView>;
}
const s=StyleSheet.create({container:{flexGrow:1,backgroundColor:"#F5F5F5",justifyContent:"center",alignItems:"center",padding:20,paddingTop:50},titulo:{fontSize:24,fontWeight:"bold",marginBottom:22,color:"#14325A"},input:{width:"100%",backgroundColor:"#FFF",borderWidth:1,borderColor:"#CCC",padding:12,borderRadius:8},mesario:{alignSelf:"flex-start",marginVertical:12,color:"#555"},card:{width:"100%",backgroundColor:"#FFF",padding:15,borderRadius:8,marginBottom:10,alignItems:"center",elevation:2},nome:{fontSize:18,marginBottom:5},percentual:{color:"#666",marginBottom:10},botao:{backgroundColor:"#0064A0",padding:12,borderRadius:6,width:"80%",alignItems:"center"},texto:{color:"#FFF",fontWeight:"bold"},rodape:{marginTop:20,alignItems:"center",width:"100%",borderTopWidth:1,borderColor:"#CCC",paddingTop:20},total:{fontSize:20,fontWeight:"bold",marginBottom:15},zerar:{backgroundColor:"#808080",padding:15,borderRadius:5}});
