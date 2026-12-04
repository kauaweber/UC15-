import { useState, useEffect } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const CampoNome = () => {
  const [nome, setNome] = useState<string>('')

  // Bloqueia alterações durante o carregamento e as operações de escrita.
  const [ocupado, setOcupado] = useState(true)

  // Executa a leitura inicial quando o componente é montado.
  useEffect(() => {
    const carregar = async () => {
      try {
        // Recupera o nome salvo quando o componente é montado.
        const salvo = await AsyncStorage.getItem('nome')
        if (salvo !== null) setNome(salvo)
      } catch (erro) {
        console.error('Não foi possível carregar os dados.', erro)
        Alert.alert('Erro', 'Não foi possível carregar os dados.')
      } finally {
        setOcupado(false)
      }
    }
    carregar()
  }, [])

  const salvar = async () => {
    if (ocupado) return
    setOcupado(true)

    try {
      // Persiste o valor atual do campo de texto.
      await AsyncStorage.setItem('nome', nome)
      Alert.alert('Nome salvo!')
    } catch (erro) {
      console.error('Não foi possível salvar o nome.', erro)
      Alert.alert('Erro', 'Não foi possível salvar o nome.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <View style={styles.container}>
      <Text>Digite seu nome:</Text>
      <TextInput editable={!ocupado} style={styles.input} value={nome}
        onChangeText={setNome} placeholder="Seu nome" />
      <TouchableOpacity disabled={ocupado} style={styles.botao} onPress={salvar}>
        <Text style={styles.botaoTexto}>Salvar</Text>
      </TouchableOpacity>
    </View>
  )
}

export default CampoNome

const styles = StyleSheet.create({
  container: { gap: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10 },
  botao: { backgroundColor: '#4ade9e', padding: 12, borderRadius: 10, alignItems: 'center' },
  botaoTexto: { fontWeight: 'bold' },
})