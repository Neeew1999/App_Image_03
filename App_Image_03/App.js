import React from 'react';
import { View, Text, Image } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, backgroundColor: 'orange', margin: 10 }}>
      <View style={{
        alignItems: 'center', backgroundColor: 'skyblue',
        flexDirection: 'column', paddingVertical: 20, height: '30%'
      }}>
        <Text style={{ fontSize: 30, color: "blue" }}>Yuri Perna de Rato</Text>
        <Image
          source={require('./img/Yuri.jpg')}
          style={{ width: 200, height: 100, borderColor: 'black', borderWidth: 3 }}
        />
      </View>

      <View style={{
        alignItems: 'center', backgroundColor: '#5f9ea0',
        flexDirection: 'row', paddingVertical: 20, paddingHorizontal: 10,
        justifyContent: "space-around"
      }}>
        <Text style={{
          fontSize: 20, color: "white", marginBottom: 20, width: '60%',
          textAlign: "justify"
        }}>
          Neymar da Silva Santos Júnior (nascido em 1992) é um futebolista brasileiro amplamente reconhecido como um dos maiores talentos de sua geração.
        </Text>

        <Image
          source={require('./img/Ney.webp')}
          style={{ width: 100, height: 100, borderColor: 'green', borderWidth: 5, borderRadius: 50 }}
        />
      </View>

      <View style={{
        alignItems: 'center', backgroundColor: '#dcdcdc',
        flexDirection: 'row', paddingVertical: 20, paddingHorizontal: 10,
        justifyContent: "space-around"
      }}>
        <Image
          source={require('./img/Ronaldinho.webp')}
          style={{
            width: 100, height: 100, borderColor: 'white', borderWidth: 2, borderTopLeftRadius: 50,
            marginHorizontal: 20
          }}
        />

        <Text style={{
          fontSize: 15, color: "gray", marginBottom: 20, width: '70%',
          textAlign: "justify"
        }}>
          - Ronaldinho Gaúcho (Ronaldo de Assis Moreira) é um ex-futebolista brasileiro. {"\n"}
          - Amplamente reconhecido como um dos jogadores mais talentosos.{"\n"}
          - Ele se destacou por sua habilidade excepcional de drible.
        </Text>
      </View>
 ;
        <View style={{width:'100%', position: 'absolute', bottom: 15, backgroundColor: 'white', alignItems: 'center'}}>
          <Image 

source={{ uri:  'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Google_Images_2015_logo.svg/1280px-Google_Images_2015_logo.svg.png' }}

          style={{ width: 300, height: 100 }} 

/>
<Text>New Cleiton dos Santos - 2026</Text>
      </View>
      </View>
  );
}

export default App;