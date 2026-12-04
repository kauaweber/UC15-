import { ScrollView, Text, StyleSheet } from 'react-native'
import CampoNome from './components/CampoNome'
import FotoPerfil from './components/FotoPerfil'
import ListaFavoritos from './components/ListaFavoritos'

export default function App() {
  // Reúne os três componentes em uma tela com rolagem.
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Meu perfil</Text>
      <FotoPerfil />
      <CampoNome />
      <Text style={styles.titulo}>Meus favoritos</Text>
      <ListaFavoritos />
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 60, gap: 24 },
  titulo: { fontSize: 22, fontWeight: 'bold' },
})