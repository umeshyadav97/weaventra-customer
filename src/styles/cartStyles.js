import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  main_container: {
    padding: "16px 80px",
    [theme.breakpoints.down("sm")]: {
      padding: "16px 21px"
    }
  },
  shop_now_btn: {
    border: `1px solid ${theme.palette.secondary.main}`,
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.text.white,
    minHeight: "35px",
    width: "120px",
    fontSize: "14px",
    padding: "10px 8px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: "white",
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  },
  card: {
    padding: "30px 0px",
    borderBottom: "1px solid #dfe7f5"
  },
  link: {
    cursor: "pointer",
    textDecoration: "none",
    color: theme.palette.text.main,
    "&:hover": {
      color: theme.palette.secondary.main
    }
  },
  product_title: {
    fontFamily: "Inter SemiBold",
    fontSize: "18px",
    textTransform: "capitalize",
    wordBreak: "break-word"
  },
  cart_title: {
    alignItems: "center"
  },
  side_header: {
    fontFamily: "Inter Regular",
    fontSize: "18px",
    fontWeight: 600
  },
  muted_text: {
    fontFamily: "Inter Regular",
    fontSize: "14px",
    fontWeight: "400",
    color: theme.palette.text.grey
  },
  content: {
    fontFamily: "Inter Regular",
    fontSize: "14px",
    textTransform: "capitalize"
  },
  remove: {
    color: theme.palette.secondary.main,
    cursor: "pointer"
  },
  label: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    marginRight: "8px"
  },
  min_add_button: {
    height: "48px",
    marginTop: "40px"
  },
  operation: {
    background: theme.palette.text.white,
    color: theme.palette.text.main,
    padding: "11px 20px",
    border: `2px solid ${theme.palette.text.lightgrey}`,
    cursor: "pointer",
    fontSize: "28px",
    fontWeight: "700"
  },

  quantity: {
    fontFamily: "Inter Bold",
    fontSize: "18px",
    textAlign: "center",
    padding: "11px 30px 13px",
    color: theme.palette.text.main,
    backgroundColor: "var(--color-surface-muted)"
  },

  left: {
    borderTopLeftRadius: "8px",
    borderBottomLeftRadius: "8px"
  },

  right: {
    borderTopRightRadius: "8px",
    borderBottomRightRadius: "8px",
    borderBottom: `2px solid ${theme.palette.text.lightgrey}`
  },
  breadcrumbs: {
    marginBottom: "30px"
  },
  breadcrumbs_text: {
    fontFamily: "Inter Medium",
    fontSize: "14px",
    fontWeight: 500,
    cursor: "pointer",
    "&:hover": {
      color: theme.palette.secondary.main
    }
  },
  header: {
    fontFamily: "Inter SemiBold",
    paddingBottom: "15px"
  },
  header_border: {
    borderBottom: `1px solid ${theme.palette.text.lightgrey}`,
    paddingBottom: "15px",
    marginBottom: 40
  },
  count_text: {
    color: theme.palette.text.grey
  },
  empty_orders: {
    marginTop: "90px"
  },
  empty_cart_image: {
    height: "288px",
    marginBottom: "50px"
  },
  first_line: {
    marginBottom: "10px"
  },
  muted_line: {
    marginBottom: "30px"
  },
  cart_image: {
    marginRight: "30px",
    borderRadius: "8px",
    border: "1px solid rgb(223, 231, 245)"
  },
  promo_card: {
    padding: "30px",
    borderRadius: "8px",
    border: `2px solid ${theme.palette.text.lightgrey}`,
    marginLeft: "auto",
    marginRight: "auto"
  },
  sub_total: {
    borderBottom: `1px solid ${theme.palette.text.lightgrey}`,
    paddingBottom: "20px"
  },
  payment_amount: {
    fontFamily: "Inter Regular",
    fontSize: "16px"
  },
  shipping: {
    borderBottom: `1px solid ${theme.palette.text.lightgrey}`,
    padding: "20px 0px"
  },
  breakup_text: {
    fontFamily: "Inter Medium",
    color: theme.palette.text.pinktext,
    fontSize: "14px",
    paddingLeft: "18px",
    cursor: "pointer"
  },
  total: {
    padding: "20px 0px 0px"
  },
  total_text: {
    fontFamily: "Inter SemiBold",
    fontSize: "16px"
  },
  container: {
    padding: "15px 10px 145px",
    maxWidth: "1440px",
    marginLeft: "auto",
    marginRight: "auto",
    [theme.breakpoints.down("sm")]: {
      padding: "15px 0px 50px"
    }
  },
  box: {
    display: "grid",
    gap: "0px",
    gridTemplateColumns: "2fr 1fr",
    [theme.breakpoints.down("md")]: {
      gap: "20px"
    },
    [theme.breakpoints.down("md")]: {
      gridTemplateColumns: "1fr"
    },
    [theme.breakpoints.up("sm")]: {
      gap: "20px"
    }
  },
  cart_box: {
    marginTop: "0px",
    display: "grid",
    gridTemplateColumns: "1fr",
    marginBottom: "auto"
  },
  shipping_box: {
    marginTop: "105px",
    [theme.breakpoints.down("md")]: {
      marginTop: "0px"
    }
  },
  address_container: {
    color: theme.palette.text.main,
    maxWidth: "1200px"
  },
  add_header: {
    color: theme.palette.text.main,
    fontSize: "24px",
    fontFamily: "Inter SemiBold"
  },
  header_box: {
    borderBottom: `1px solid ${theme.palette.text.lightgrey}`,
    wordWrap: "break-word"
  },
  back_btn: {
    marginRight: "10px",
    cursor: "pointer"
  },
  add_label: {
    fontSize: "14px",
    fontFamily: "Inter Medium",
    marginBottom: "10px"
  },
  helper: {
    // color: "#ff0040",
    color: "var(--color-error) ",
    fontSize: "14px",
    fontFamily: "Inter Medium"
  },
  cancelBtn: {
    marginTop: "10px",
    marginRight: "10px",
    height: "48px",
    width: "200px",
    [theme.breakpoints.down("md")]: {
      width: "120px",
      minWidth: "120px"
    },
    [theme.breakpoints.down("sm")]: {
      width: "100px",
      minWidth: "100px"
    }
  },
  saveAddressBtn: {
    width: "200px",
    marginTop: "10px",
    [theme.breakpoints.down("md")]: {
      width: "180px"
    },
    [theme.breakpoints.down("sm")]: {
      width: "170px"
    }
  },
  btnText: {
    fontSize: "14px",
    fontFamily: "Inter SemiBold"
  },
  address_card: {
    marginTop: "16px",
    border: `2px solid ${theme.palette.text.lightgrey}`,
    padding: "20px",
    borderRadius: "8px",
    fontFamily: "Inter Regular"
  },
  cart_container: {
    padding: "20px"
  },
  saved_card: {
    border: `1px solid ${theme.palette.text.lightgrey}`,
    padding: "18px",
    marginBottom: "20px",
    borderRadius: "8px",
    maxWidth: "422px"
  },
  brand_icon: {
    marginRight: "14px"
  },

  card_no: {
    fontSize: "14px",
    margin: "-2px 0px 8px"
  },

  card_name: {
    color: theme.palette.text.grey,
    fontSize: "14px"
  },
  remove_btn: {
    width: "140px",
    minWidth: "140px",
    height: "48px",
    minHeight: "48px"
  },
  paymnet_mode_text: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px"
  },
  choose_payment: {
    marginTop: "25px",
    fontFamily: "Inter SemiBold",
    fontSize: "18px"
  },
  payment_selection: {
    marginTop: "30px",
    borderRadius: "8px",

    marginBottom: "auto"
  },
  payment_mode_card: {
    padding: "28px 5px 28px 20px",
    borderLeft: `8px solid ${theme.palette.secondary.main}`,
    borderTopLeftRadius: "8px",
    borderBottomLeftRadius: "8px",
    borderBlock: "1px solid var(--color-primary)",
    borderRadius: "8px",
    borderRight: "1px solid var(--color-primary)",
    backgroundColor: "var(--color-surface-muted)"
  },
  active: {
    borderLeft: `8px solid ${theme.palette.secondary.main}`,
    backgroundColor: theme.palette.text.white
  },
  payment_mode_credit: {
    padding: "28px 0px 28px 20px",
    borderLeft: "8px solid #A4B3CC",
    borderBottomLeftRadius: "8px",
    wordWrap: "break-word",
    borderTopLeftRadius: "8px",
    borderBlock: "1px solid #dfe7f5",
    borderRadius: "8px",
    borderRight: "1px solid #dfe7f5",
    backgroundColor: "var(--color-surface-muted)"
  },
  chosen_payment: {
    marginTop: "30px"
  },
  card_label: {
    marginBottom: "5px",
    fontFamily: "Inter Medium",
    fontSize: "14px"
  },
  card_input: {
    marginBottom: "30px"
  },
  payment_text: {
    fontFamily: "Inter Regular",
    color: theme.palette.text.grey,
    fontSize: "14px"
  },

  /* Cart Style */
  order_success: {
    padding: "15px 10px 145px 10px",
    maxWidth: "1440px",
    marginLeft: "auto",
    marginRight: "auto",
    [theme.breakpoints.down("sm")]: {
      padding: "15px 10px 80px 10px"
    }
  },
  greenTick: {
    width: "60px",
    marginRight: "10px"
  },
  order_header: {
    fontFamily: "Inter Bold",
    lineHeight: "48px",
    zIndex: "2",
    textAlign: "center"
  },
  order_header_box: {
    position: "relative",
    paddingRight: "20px"
  },
  rectangle: {
    height: "19px",
    width: "138px",
    zIndex: -1,
    position: "absolute",
    top: "17px",
    right: 0
  },
  order_box: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "40px",
    [theme.breakpoints.down("md")]: {
      gap: "20px"
    },
    [theme.breakpoints.down("md")]: {
      gap: "20px",
      gridTemplateColumns: "1fr"
    },
    [theme.breakpoints.up("sm")]: {
      gap: "20px"
    }
  },
  order_details: {
    padding: "30px",
    border: `2px solid ${theme.palette.text.lightgrey}`,
    borderRadius: "8px"
  },
  order_card: {
    border: `2px solid ${theme.palette.text.lightgrey}`,
    marginTop: "40px",
    padding: "20px 27px 16px 30px",
    borderRadius: "8px",
    position: "relative"
  },
  header_content: {
    paddingTop: "10px",
    paddingBottom: "30px"
  },
  order_info_label: {
    fontFamily: "Inter Regular",
    fontSize: "16px",
    marginRight: "10px",
    marginBottom: "14px"
  },
  order_info_content: {
    fontFamily: "Inter Medium",
    fontSize: "16px",
    marginTop: "2px"
  },
  dashboard_btn: {
    marginTop: "40px",
    maxWidth: "318px",
    border: `1px solid ${theme.palette.secondary.main}`,
    borderRadius: "8px",
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.text.white,
    minHeight: "48px",
    fontSize: "14px",
    padding: "10px 8px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: "white",
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    },
    [theme.breakpoints.down("md")]: {
      marginTop: "20px"
    }
  },
  outline_btn: {
    color: theme.palette.secondary.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.secondary.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  },
  outline_sec_btn: {
    color: theme.palette.text.main,
    background: theme.palette.text.white,
    border: `2px solid ${theme.palette.text.main}`,
    borderRadius: "8px",
    minWidth: "186px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.text.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  },
  outline_wide_btn: {
    color: theme.palette.secondary.main,
    background: theme.palette.text.white,
    borderRadius: "8px",
    minHeight: "48px",
    "&:hover": {
      backgroundColor: theme.palette.secondary.main,
      color: theme.palette.text.white,
      boxShadow: "0 0 15px 0 rgba(0,0,0,0.22)"
    }
  }
}))
