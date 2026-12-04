
import { Image, StyleSheet } from "react-native";
import { Card, Text } from "react-native-paper";
import { Pokemon } from "../types/Pokemon";
import React from "react";

type Props = {
  pokemon: Pokemon;
  onPress?: () => void;
};

export default function PokemonCard({
  pokemon,
  onPress,
}: Props) {
  return (
    <Card onPress={onPress} style={styles.card}>
      <Card.Content style={{ alignItems: "center" }}>
        <Text style={styles.number}>
          #{String(pokemon.id).padStart(3, "0")}
        </Text>

        <Image
          source={{ uri: pokemon.image }}
          style={styles.image}
        />

        <Text
          variant="headlineSmall"
          style={styles.name}
        >
          {pokemon.name}
        </Text>

        <Text>{pokemon.types.join(" / ")}</Text>

        {onPress && (
          <Text style={styles.choose}>
            Escolher Pokémon
          </Text>
        )}
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    marginVertical: 8,
    borderRadius: 20,
  },

  image: {
    width: 150,
    height: 150,
  },

  name: {
    textTransform: "capitalize",
    fontWeight: "bold",
  },

  number: {
    color: "#66758A",
  },

  choose: {
    color: "#D93645",
    marginTop: 8,
  },
});
