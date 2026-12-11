import { useTheme } from "@mui/system"

export const useStyles = () => {
  const theme = useTheme()
  return {
    main_container: {
      padding: "16px 10px",
      [theme.breakpoints.down("sm")]: {
        padding: "16px 21px"
      }
    },
    header: {
      fontFamily: "Inter Regular",
      fontSize: "24px",
      fontWeight: "600"
    },
    muted_header: {
      fontFamily: "Inter Regular",
      fontSize: "24px",
      fontWeight: "400",
      color: "var(--color-text-muted)"
    },
    empty_wishlist: {
      height: "498px",
      marginBottom: "50px"
    },
    side_header: {
      letterSpacing: "0.5px",
      fontSize: "18px",
      fontWeight: 600
    },
    muted_text: {
      fontFamily: "Inter Regular",
      fontSize: "14px",
      fontWeight: "400",
      color: theme.palette.text.grey
    },
    shop_now_btn: {
      border: `1px solid ${theme.palette.secondary.main}`,
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      maxHeight: "35px",
      width: "120px",
      fontSize: "14px",
      padding: "10px 8px",
      "&:hover": {
        backgroundColor: theme.palette.secondary.main,
        color: "white",
        boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
      }
    },
    // Product Card

    // product_card :{
    //   width: "180px",
    // }
    image_container: {
      position: "relative"
    },
    top_right: {
      position: "absolute",
      top: "8px",
      right: "10px",
      borderRadius: "8px",
      cursor: "pointer"
    },
    product_image: {
      padding: "9px 9px 3px 9px",
      width: "15px"
    },
    product_content: {
      marginBottom: "12px",
      cursor: "pointer"
    },
    Link: {
      textTransform: "capitalize",
      fontWeight: 600,
      fontSize: "12px",
      cursor: "pointer",
      "&:hover": {
        color: theme.palette.text.pinktext
      }
    }
  }
}
