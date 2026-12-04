import { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const CHAVE_FAVORITOS = '@app:favoritos'

const ListaFavoritos = () => {
  const [favoritos, setFavoritos] = useState<string[]>([])
  const [produto, setProduto] = useState<string>('')

  // Bloqueia alterações durante o carregamento e as operações de escrita.
  const [ocupado, setOcupado] = useState(true)

  // Executa a leitura inicial quando o componente é montado.
  useEffect(() => {
    const carregar = async () => {
      try {
        // Recupera o JSON salvo anteriormente.
        const salvos = await AsyncStorage.getItem(CHAVE_FAVORITOS)
        // Converte o texto JSON novamente em uma lista.
        if (salvos !== null) setFavoritos(JSON.parse(salvos))
      } catch (erro) {
        console.error('Não foi possível carregar os dados.', erro)
        Alert.alert('Erro', 'Não foi possível carregar os dados.')
      } finally {
        setOcupado(false)
      }
    }
    carregar()
  }, [])

  const adicionarFavorito = async () => {
    if (ocupado) return
    setOcupado(true)

    try {
      // Remove espaços extras e evita valores vazios ou repetidos.
      const nome = produto.trim()
      if (!nome || favoritos.includes(nome)) return

      // Cria uma nova lista sem modificar a anterior.
      const atualizados = [...favoritos, nome]
      // Converte a lista em texto e salva antes de atualizar a tela.
      await AsyncStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(atualizados))
      setFavoritos(atualizados)
      setProduto('')
    } catch (erro) {
      console.error('Não foi possível adicionar o favorito.', erro)
      Alert.alert('Erro', 'Não foi possível adicionar o favorito.')
    } finally {
      setOcupado(false)
    }
  }

  const removerFavorito = async (nome: string) => {
    if (ocupado) return
    setOcupado(true)

    try {
      // Cria uma lista sem o favorito selecionado.
      const atualizados = favoritos.filter(item => item !== nome)
      // Converte a lista em texto e salva antes de atualizar a tela.
      await AsyncStorage.setItem(CHAVE_FAVORITOS, JSON.stringify(atualizados))
      setFavoritos(atualizados)
    } catch (erro) {
      console.error('Não foi possível remover o favorito.', erro)
      Alert.alert('Erro', 'Não foi possível remover o favorito.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <View style={styles.container}>
      <TextInput editable={!ocupado} style={styles.input} value={produto}
        onChangeText={setProduto} placeholder="Novo favorito" />
      <TouchableOpacity disabled={ocupado} style={styles.botao} onPress={adicionarFavorito}>
        <Text>Adicionar favorito</Text>
      </TouchableOpacity>
      {favoritos.map(item => (
        <View key={item} style={styles.item}>
          <Text>{item}</Text>
          <TouchableOpacity disabled={ocupado} onPress={() => removerFavorito(item)}>
            <Text style={styles.remover}>Remover</Text>
          </TouchableOpacity>
        </View>
      ))}
    </View>
  )
}

export default ListaFavoritos

const styles = StyleSheet.create({
  container: { gap: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  botao: { backgroundColor: '#4ade9e', padding: 12, borderRadius: 10, alignItems: 'center' },
  item: { flexDirection: 'row', justifyContent: 'space-between', padding: 10, backgroundColor: '#eee', borderRadius: 8 },
  remover: { color: '#b91c1c' },
})