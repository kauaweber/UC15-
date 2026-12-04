
import { useState } from "react";
import { PaperProvider } from "react-native-paper";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

import { Pokemon } from "./src/types/Pokemon";
import Selection from "./src/pages/Selection";
import Game from "./src/pages/Game";
import { theme } from "./src/styles/theme";

export default function App() {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <SafeAreaView
          style={{
            flex: 1,
            backgroundColor: theme.colors.background,
          }}
        >
          {pokemon ? (
            <Game
              initial={pokemon}
              onReset={() => setPokemon(null)}
            />
          ) : (
            <Selection onSelect={setPokemon} />
          )}
        </SafeAreaView>
      </PaperProvider>
    </SafeAreaProvider>
  );
}
