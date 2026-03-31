import * as React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Linking } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
const Drawer = createDrawerNavigator();

function Tela1() {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Image
          style={styles.tamanhoimagem}
          source={require('./assets/foto.jpg')}
        />
        <Text style={styles.titulo}>Luccas Santos Barbosa</Text>
        <Text style={styles.text}>Descrição:</Text>
        <Text style={styles.descricao}>
          Olá, meu nome é Luccas Santos Barbosa, tenho 16 anos e sou aluno de
          uma escola técnica (ETEC) em Itanhaém - São Paulo no Brasil.
        </Text>
        <Text></Text>
        <Text style={styles.text}>Telefone para contato:</Text>
        <Text style={styles.text} onPress={ () =>{Linking.openURL('https://wa.me/qr/YMBOCFVUFSI5F1')}} >(13) 99752-1210</Text>
        <Text style={styles.text}> </Text>
        <Text style={styles.text}>E-Mail para contato:</Text>
        <Text style={styles.text} onPress={ () =>{Linking.openURL('mailto:luccassantosbarbosa@gmail.com')}} >Luccassantosbarbosa@gmail.com</Text>
      </View>
    </View>
  );
}

function Tela2() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.containerlist} edges={['top']}>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
          <View style={styles.subContainer}>
            <Image
              style={styles.logoempresa}
              source={require('./assets/ALFA-ENG_MARCA 1.png')}
            />
            <Text style={styles.titulo}>
              Assistente Administrativo – Empresa Alfa Soluções
            </Text>
            <Text style={styles.text}>(2022 – 2023)</Text>
            <Text style={styles.descricao}>
              Atuei no apoio às rotinas administrativas da empresa, organizando
              documentos, atendendo clientes por telefone e auxiliando no
              controle de planilhas. Também colaborei com a equipe na elaboração
              de relatórios mensais.
            </Text>
            <Image
              style={styles.logoempresa}
              source={require('./assets/modajovem.png')}
            />
            <Text style={styles.titulo}>
              Atendente de Loja – Loja Moda Jovem
            </Text>
            <Text style={styles.text}>(2023 – 2024)</Text>
            <Text style={styles.descricao}>
              Responsável pelo atendimento ao público, organização do estoque e
              reposição de produtos nas prateleiras. Desenvolvi habilidades de
              comunicação, trabalho em equipe e resolução de problemas no dia a
              dia.
            </Text>
            <Image
              style={styles.logoempresa}
              source={require('./assets/tech_info_one_cover.jpg')}
            />
            <Text style={styles.titulo}>
              Estagiário de Informática – TechInfo Serviços
            </Text>
            <Text style={styles.text}>(2024 - atual)</Text>
            <Text style={styles.descricao}>
              Responsável pelo atendimento ao público, organização do estoque e
              reposição de produtos nas prateleiras. Desenvolvi habilidades de
              comunicação, trabalho em equipe e resolução de problemas no dia a
              dia.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Tela3() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.containerlist} edges={['top']}>
        <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
          <View style={styles.subContainer}>
            <Image
              style={styles.logoempresa}
              source={require('./assets/images.jpg')}
            />
            <Text style={styles.titulo}>
              E.M. Silvia Regina Schiavon Marasca
            </Text>
            <Text style={styles.text}>(2016 – 2024)</Text>
            <Text style={styles.descricao}>Ensino fundamental completo.</Text>
            <Image
              style={styles.logoempresa}
              source={require('./assets/etec-identidade.jpg')}
            />
            <Text style={styles.titulo}>ETEC - Itanhaém</Text>
            <Text style={styles.text}>(2025 - 2027)</Text>
            <Text style={styles.descricao}>
              Cursando ensino médio com curso tecnico em Desenvolvimento de
              Sistemas.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

function Tela4() {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Text style={styles.titulo}>Tecnologica</Text>
        <Text style={styles.descricao}>
          Tecnologia Informática básica (Word, Excel, PowerPoint), Montagem e
          manutenção de computadores, Programação (Java, Python, JavaScript),
          Uso de sistemas operacionais(Windows, Linux)
        </Text>
        <Text style={styles.titulo}>Escolar</Text>
        <Text style={styles.descricao}>
          Lógica de programação, Banco de dados, Redes de computadores,
          Desenvolvimento de sites
        </Text>
        <Text style={styles.titulo}>Outras áreas</Text>
        <Text style={styles.descricao}>
          Edição de imagem (Photoshop, Canva), Digitação rápida, Inglês
          básico/intermediário, Uso de ferramentas específicas
        </Text>
      </View>
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Tela1">
        <Drawer.Screen
          name="Tela1"
          component={Tela1}
          options={{ title: 'Dados pessoais' }}
        />
        <Drawer.Screen
          name="Tela2"
          component={Tela2}
          options={{ title: 'Experiência profissional' }}
        />

        <Drawer.Screen
          name="Tela3"
          component={Tela3}
          options={{ title: 'Experiência acadêmica' }}
        />

        <Drawer.Screen
          name="Tela4"
          component={Tela4}
          options={{ title: 'Competências técnicas' }}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 100,
    backgroundColor: '#63B6FF',
  },
  containerlist: {
    flex: 1,
    paddingHorizontal: 25,
    paddingTop: 10,
    backgroundColor: '#63B6FF',
  },
  subContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    backgroundColor: '#ffffff',
    borderRadius: 20,
    width: '100%',
  },
  tamanhoimagem: {
    height: 150,
    width: 150,
    borderRadius: 100,
  },
  titulo: {
    margin: 10,
    fontSize: 22,
    textAlign: 'center',
  },
  text: {
    alignItems: 'center',
    fontSize: 18,
  },
  descricao: {
    marginHorizontal: 1,
    fontSize: 16,
    textAlign: 'center',
  },
  logoempresa: {
    height: 200,
    width: '100%',
    borderRadius: 20,
    marginVertical: 20,
  },
});
