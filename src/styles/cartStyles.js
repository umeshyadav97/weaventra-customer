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
    color: "#718078",
    "&:hover": {
      color: "#bd4e2c"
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
    color: "#173f35",
    maxWidth: "1200px",
    padding: "32px 28px 64px",
    margin: "0 auto",
    [theme.breakpoints.down("sm")]: { padding: "24px 16px 40px" }
  },
  add_header: {
    color: "#173f35",
    fontSize: "30px",
    lineHeight: 1.2,
    fontFamily: "Inter SemiBold",
    [theme.breakpoints.down("sm")]: { fontSize: "25px" }
  },
  form_subtitle: {
    color: "#718078",
    fontSize: "14px",
    lineHeight: 1.5,
    marginTop: "7px"
  },
  address_section_header: {
    color: "#173f35",
    fontFamily: "Inter SemiBold",
    fontSize: "17px",
    lineHeight: 1.3,
    margin: 0
  },
  address_button_text: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    color: "inherit",
    textTransform: "none"
  },
  header_box: {
    borderBottom: "1px solid #e8dfd2",
    wordWrap: "break-word",
    paddingBottom: "20px",
    marginBottom: "24px"
  },
  back_btn: {
    width: "40px",
    height: "40px",
    marginRight: "12px",
    color: "#173f35",
    backgroundColor: "#fffdfa",
    border: "1px solid #e8dfd2",
    borderRadius: "12px",
    transition: "background-color 160ms ease, transform 160ms ease",
    "&:hover": {
      backgroundColor: "#e8f0e9",
      transform: "translateX(-2px)"
    }
  },
  border: {
    padding: "24px 28px 28px",
    marginBottom: "20px",
    marginLeft: "auto",
    marginRight: "auto",
    border: "1px solid #e8dfd2",
    borderRadius: "18px",
    backgroundColor: "#fffdfa",
    boxShadow: "0 8px 28px rgba(40, 51, 43, 0.045)",
    "& .MuiOutlinedInput-root": {
      height: "52px",
      padding: 0,
      borderRadius: "12px",
      backgroundColor: "#fffdfa",
      "& fieldset": { borderColor: "#ded8ce" },
      "&:hover fieldset": { borderColor: "#8ca397" },
      "&.Mui-focused fieldset": { borderColor: "#2a7257", borderWidth: "1.5px" }
    },
    "& .MuiOutlinedInput-input": { padding: "14px 15px", fontSize: "15px" },
    "& .MuiSelect-select": { padding: "14px 15px" },
    "& .MuiFormHelperText-root": { marginLeft: "2px" },
    "& .MuiFormHelperText-root:not(.Mui-error)": { display: "none" },
    [theme.breakpoints.down("sm")]: { padding: "20px 16px 22px" }
  },
  detailHeader: {
    paddingBottom: "14px",
    borderBottom: "1px solid #f0e9df"
  },
  inputContainer: {
    marginTop: "16px",
    "& .MuiOutlinedInput-root": {
      height: "52px",
      padding: 0,
      borderRadius: "12px",
      backgroundColor: "#fffdfa",
      "& fieldset": { borderColor: "#ded8ce" },
      "&:hover fieldset": { borderColor: "#8ca397" },
      "&.Mui-focused fieldset": { borderColor: "#2a7257", borderWidth: "1.5px" }
    },
    "& .MuiOutlinedInput-input": { padding: "14px 15px", fontSize: "15px" },
    "& .MuiSelect-select": { padding: "14px 15px" },
    "& .MuiFormHelperText-root": { marginLeft: "2px" },
    "& .MuiFormHelperText-root:not(.Mui-error)": { display: "none" }
  },
  add_label: {
    color: "#304d42",
    fontSize: "13px",
    fontFamily: "Inter Medium",
    marginBottom: "8px"
  },
  address_form_actions: {
    gap: "12px",
    marginTop: "20px",
    "& .MuiButton-root": { minWidth: 0, flex: "0 1 180px" },
    [theme.breakpoints.down("sm")]: { justifyContent: "space-between" }
  },
  helper: {
    // color: "#ff0040",
    color: "var(--color-error) ",
    fontSize: "14px",
    fontFamily: "Inter Medium"
  },
  cancelBtn: {
    marginTop: 0,
    marginRight: 0,
    height: "48px",
    width: "180px",
    [theme.breakpoints.down("md")]: {
      width: "150px",
      minWidth: "150px"
    },
    [theme.breakpoints.down("sm")]: {
      width: "calc(50% - 8px)",
      minWidth: "0"
    }
  },
  saveAddressBtn: {
    width: "180px",
    marginTop: 0,
    [theme.breakpoints.down("md")]: {
      width: "180px"
    },
    [theme.breakpoints.down("sm")]: {
      width: "calc(50% - 8px)"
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
  address_primary_btn: {
    color: "#fffdfa",
    background: "#173f35",
    border: "1px solid #173f35",
    borderRadius: "11px",
    minWidth: "186px",
    minHeight: "48px",
    padding: "0 20px",
    textTransform: "none",
    fontWeight: 700,
    "&:hover": {
      backgroundColor: "#245a49",
      borderColor: "#245a49",
      boxShadow: "0 8px 18px rgba(23, 63, 53, 0.16)"
    }
  },
  address_secondary_btn: {
    color: "#173f35",
    background: "#fffdfa",
    border: "1px solid #d8e2da",
    borderRadius: "11px",
    minWidth: "186px",
    minHeight: "48px",
    padding: "0 20px",
    textTransform: "none",
    fontWeight: 700,
    "&:hover": {
      backgroundColor: "#f4f8f5",
      borderColor: "#8ca397",
      boxShadow: "0 6px 16px rgba(23, 63, 53, 0.08)"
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
