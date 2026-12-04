
import React from "react";
import { Button } from "react-native-paper";

type Props = {
  label: string;
  icon: string;
  onPress: () => void;
  disabled?: boolean;
};

export default function ActionButton({
  label,
  icon,
  onPress,
  disabled,
}: Props) {
  return (
    <Button
      mode="contained-tonal"
      icon={icon}
      onPress={onPress}
      disabled={disabled}
      style={{
        marginVertical: 4,
        borderRadius: 12,
      }}
    >
      {label}
    </Button>
  );
}
