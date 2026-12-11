export const useStyles = () => {
  return {
    main: {
      minHeight: "calc(100vh - 72px)",
      // backgroundImage: "url('images/backgrounds/landingPage/background.jpg')",
      padding: "2% 3%",
      backgroundSize: "cover",
      backgroundRepeat: "no-repeat",
      backgroundAttachment: "fixed",
      backgroundColor: "var(--color-background)"
    },
    updateWrapper: {
      backgroundColor: "var(--color-surface)",
      padding: 2,
      borderRadius: 2,
      fontSize: 10
    }
  }
}
