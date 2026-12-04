
import { useState, useEffect } from "react";
import { ScrollView } from "react-native";
import {
  Text,
  ActivityIndicator,
  Button,
} from "react-native-paper";

import { Pokemon } from "../types/Pokemon";
import { starters } from "../data/game";
import { getPokemon } from "../services/pokeapi";
import PokemonCard from "../components/PokemonCard";
import React from "react";

type Props = {
  onSelect: (pokemon: Pokemon) => void;
};

export default function Selection({ onSelect }: Props) {
  const [pokemon, setPokemon] = useState<Pokemon[]>([]);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  // Carrega os Pokémon iniciais da API.
  useEffect(() => {
    let active = true;

    setError("");

    Promise.all(starters.map(getPokemon))
      .then((data) => {
        if (active) {
          setPokemon(data);
        }
      })
      .catch(() => {
        if (active) {
          setError(
            "Falha ao carregar. Verifique a internet."
          );
        }
      });

    return () => {
      active = false;
    };
  }, [attempt]);

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 32,
      }}
    >
      <Text
        variant="headlineMedium"
        style={{
          fontWeight: "bold",
          color: "#D93645",
        }}
      >
        Pokégotchi
      </Text>

      <Text variant="titleMedium">
        Escolha seu companheiro!
      </Text>

      {error ? (
        <>
          <Text>{error}</Text>

          <Button
            onPress={() => setAttempt((a) => a + 1)}
          >
            Tentar novamente
          </Button>
        </>
      ) : pokemon.length === 0 ? (
        <ActivityIndicator style={{ margin: 30 }} />
      ) : (
        pokemon.map((p) => (
          <PokemonCard
            key={p.id}
            pokemon={p}
            onPress={() => onSelect(p)}
          />
        ))
      )}
    </ScrollView>
  );
}
