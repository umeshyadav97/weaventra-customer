export const useStyles = () => {
  return {
    formField: {
      width: "100%",
      "& .MuiOutlinedInput-root": {
        minHeight: 52,
        borderRadius: 2,
        backgroundColor: "var(--color-surface)",
        "& fieldset": { borderColor: "var(--color-border)" },
        "&:hover fieldset": { borderColor: "var(--color-text-muted)" },
        "&.Mui-focused fieldset": { borderColor: "var(--color-primary)", borderWidth: 1.5 }
      },
      "& .MuiFormHelperText-root": { mx: 0, mt: 0.75 }
    },
    label: {
      fontFamily: "Inter Regular !important",
      marginTop: "0.75rem",
      color: "var(--color-text-primary)",
      fontSize: "16px !important",
      fontWeight: "600",
      lineHeight: "24px",
      letterSpacing: "0.5px",
      textAlign: "left"
    },
    inputStyles: {
      fontSize: 14,
      padding: 14
    },
    inputLabel: {
      fontSize: 14
    }
  }
}
