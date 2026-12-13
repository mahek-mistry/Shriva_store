import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { COLORS } from '../../constants/colors';
import { FONT_FAMILY } from '../../constants/typography';

export function InputField({
  label,
  required = false,
  optional = false,
  error,
  multiline = false,
  style,
  inputStyle,
  ...props
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {optional ? (
            <Text style={styles.optional}> (optional)</Text>
          ) : required ? (
            <Text style={styles.required}> *</Text>
          ) : null}
        </Text>
      ) : null}
      <TextInput
        placeholderTextColor={COLORS.mutedSoft}
        multiline={multiline}
        onFocus={e => {
          setFocused(true);
          props.onFocus?.(e);
        }}
        onBlur={e => {
          setFocused(false);
          props.onBlur?.(e);
        }}
        {...props}
        style={[
          styles.input,
          multiline && styles.multiline,
          focused && styles.focused,
          Boolean(error) && styles.errorBorder,
          inputStyle,
        ]}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontFamily: FONT_FAMILY.sansMedium,
    fontSize: 13,
    color: COLORS.ink,
    marginBottom: 6,
  },
  optional: {
    fontFamily: FONT_FAMILY.sansRegular,
    color: COLORS.muted,
  },
  required: {
    color: COLORS.danger,
  },
  input: {
    minHeight: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 14,
    color: COLORS.ink,
  },
  multiline: {
    minHeight: 82,
    textAlignVertical: 'top',
  },
  focused: {
    borderColor: COLORS.maroon,
  },
  errorBorder: {
    borderColor: COLORS.danger,
  },
  errorText: {
    marginTop: 5,
    fontFamily: FONT_FAMILY.sansRegular,
    fontSize: 12,
    color: COLORS.danger,
  },
});

export default InputField;
