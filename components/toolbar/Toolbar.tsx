import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { COLORS, WIDTHS } from '../../constants/drawing';
import type { StrokeColor, StrokeWidth } from '../../types/drawing';
import { styles } from './styles';

interface ColorSwatchProps {
  color: StrokeColor;
  selected: boolean;
  onSelect: (color: StrokeColor) => void;
}

function ColorSwatch({ color, selected, onSelect }: ColorSwatchProps) {
  return (
    <Pressable
      onPress={() => onSelect(color)}
      style={[
        styles.colorSwatch,
        { backgroundColor: color },
        selected && styles.colorSwatchSelected,
      ]}
    />
  );
}

interface WidthOptionProps {
  width: StrokeWidth;
  selected: boolean;
  activeColor: StrokeColor;
  onSelect: (width: StrokeWidth) => void;
}

function WidthOption({ width, selected, activeColor, onSelect }: WidthOptionProps) {
  return (
    <Pressable
      onPress={() => onSelect(width)}
      style={[styles.widthButton, selected && styles.widthButtonSelected]}
    >
      <View
        style={[
          styles.widthDot,
          {
            width: width * 2,
            height: width * 2,
            borderRadius: width,
            backgroundColor: activeColor,
          },
        ]}
      />
    </Pressable>
  );
}

interface ToolbarProps {
  strokeColor: StrokeColor;
  strokeWidth: StrokeWidth;
  onColorChange: (color: StrokeColor) => void;
  onWidthChange: (width: StrokeWidth) => void;
  onClear: () => void;
}

export default function Toolbar({
  strokeColor,
  strokeWidth,
  onColorChange,
  onWidthChange,
  onClear,
}: ToolbarProps) {
  return (
    <View style={styles.toolbar}>
      <View style={styles.colorRow}>
        {COLORS.map((c) => (
          <ColorSwatch key={c} color={c} selected={strokeColor === c} onSelect={onColorChange} />
        ))}
      </View>

      <View style={styles.widthRow}>
        {WIDTHS.map((w) => (
          <WidthOption
            key={w}
            width={w}
            selected={strokeWidth === w}
            activeColor={strokeColor}
            onSelect={onWidthChange}
          />
        ))}
      </View>

      <Pressable
        onPress={onClear}
        style={({ pressed }) => [styles.clearButton, pressed && styles.clearButtonPressed]}
      >
        <Text style={styles.clearButtonText}>Clear</Text>
      </Pressable>
    </View>
  );
}
