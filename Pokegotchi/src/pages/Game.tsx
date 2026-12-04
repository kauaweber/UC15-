
import { useState, useEffect } from "react";
import { ScrollView, Alert } from "react-native";
import {
  Card,
  Text,
  ProgressBar,
  Button,
} from "react-native-paper";

import { Pokemon } from "../types/Pokemon";

import {
  actions,
  initialStats,
  evolutions,
} from "../data/game";

import { updateStats, mood } from "../utils/game";
import { getPokemon } from "../services/pokeapi";

import PokemonCard from "../components/PokemonCard";
import StatBar from "../components/StatBar";
import ActionButton from "../components/ActionButton";
import React from "react";

type Props = {
  initial: Pokemon;
  onReset: () => void;
};

export default function Game({ initial, onReset }: Props) {
  const [pokemon, setPokemon] = useState(initial);
  const [stats, setStats] = useState(initialStats);

  // Controla a experiência acumulada.
  const [totalXp, setTotalXp] = useState(0);

  const [message, setMessage] = useState("");
  const [retry, setRetry] = useState(0);
  const [evolutionError, setEvolutionError] = useState(false);

  // A cada 100 XP, o Pokémon sobe um nível.
  const level = 1 + Math.floor(totalXp / 100);
  const xp = totalXp % 100;

  // Passagem automática do tempo.
  useEffect(() => {
    const timer = setInterval(() => {
      setStats((s) =>
        updateStats(s, {
          saciedade: -3,
          felicidade: -2,
          energia: -2,
          higiene: -1,
        })
      );
    }, 10000);

    return () => clearInterval(timer);
  }, []);

  // Exibe uma mensagem quando o Pokémon sobe de nível.
  useEffect(() => {
    if (level > 1) {
      setMessage(
        `Seu Pokémon subiu para o nível ${level}!`
      );
    }
  }, [level]);

  // Verifica se o Pokémon pode evoluir.
  useEffect(() => {
    const next = evolutions[pokemon.name];

    if (!next || level < next.level) {
      return;
    }

    let active = true;

    setEvolutionError(false);

    getPokemon(next.name)
      .then((p) => {
        if (active) {
          setPokemon(p);

          setMessage(
            `${pokemon.name} evoluiu para ${p.name}!`
          );
        }
      })
      .catch(() => {
        if (active) {
          setEvolutionError(true);
        }
      });

    return () => {
      active = false;
    };
  }, [level, pokemon.name, retry]);

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 18,
        paddingBottom: 32,
        gap: 10,
      }}
    >
      <Text
        variant="headlineSmall"
        style={{
          fontWeight: "bold",
          color: "#D93645",
        }}
      >
        Pokégotchi
      </Text>

      {/* Informações do Pokémon */}
      <PokemonCard pokemon={pokemon} />

      {/* Atributos e experiência */}
      <Card style={{ backgroundColor: "#FFFFFF" }}>
        <Card.Content>
          <Text variant="titleLarge">
            {mood(stats)}
          </Text>

          <Text style={{ marginTop: 10 }}>
            Nível {level} • XP {xp}/100
          </Text>

          <ProgressBar
            progress={xp / 100}
            color="#245B91"
            style={{
              height: 8,
              marginVertical: 8,
              borderRadius: 6,
            }}
          />

          {message !== "" && (
            <Text style={{ color: "#245B91" }}>
              {message}
            </Text>
          )}

          {evolutionError && (
            <Button
              onPress={() => setRetry((r) => r + 1)}
            >
              Tentar evolução novamente
            </Button>
          )}

          <StatBar
            label="Saciedade"
            value={stats.saciedade}
            color="#F29B38"
          />

          <StatBar
            label="Felicidade"
            value={stats.felicidade}
            color="#E7BA35"
          />

          <StatBar
            label="Energia"
            value={stats.energia}
            color="#458BDD"
          />

          <StatBar
            label="Higiene"
            value={stats.higiene}
            color="#35A88B"
          />
        </Card.Content>
      </Card>

      {/* Ações do jogador */}
      <Card style={{ backgroundColor: "#FFFFFF" }}>
        <Card.Content>
          <Text variant="titleMedium">
            Cuide do seu Pokémon
          </Text>

          {actions.map((a) => (
            <ActionButton
              key={a.label}
              label={a.label}
              icon={a.icon}
              disabled={
                a.xp > 0 &&
                (
                  stats.energia <
                    Math.abs(a.changes.energia ?? 0) ||
                  stats.saciedade <
                    Math.abs(a.changes.saciedade ?? 0)
                )
              }
              onPress={() => {
                setStats((s) =>
                  updateStats(s, a.changes)
                );

                setTotalXp((x) => x + a.xp);
              }}
            />
          ))}
        </Card.Content>
      </Card>

      {/* Voltar para a seleção de Pokémon */}
      <Button
        onPress={() =>
          Alert.alert(
            "Recomeçar?",
            "O progresso atual será perdido.",
            [
              {
                text: "Cancelar",
                style: "cancel",
              },
              {
                text: "Recomeçar",
                onPress: onReset,
              },
            ]
          )
        }
      >
        Escolher outro Pokémon
      </Button>
    </ScrollView>
  );
}
