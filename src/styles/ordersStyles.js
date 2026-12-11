import { makeStyles } from "@mui/styles"

export const useStyles = makeStyles((theme) => ({
  order_grid: {
    marginLeft: "32px",
    marginRight: "20px",
    [theme.breakpoints.down("sm")]: {
      marginLeft: "0px",
      marginRight: "0px"
    }
  },
  Link: {
    textTransform: "capitalize",
    fontWeight: 600,
    fontSize: "12px",
    cursor: "pointer",
    "&:hover": {
      color: theme.palette.text.pinktext
    }
  },
  tabs: {
    borderTopLeftRadius: "14px",
    borderTopRightRadius: "14px",
    backgroundColor: theme.palette.text.white,
    borderBottom: `2px solid ${theme.palette.text.lightgrey}`
  },
  stepCtr: {
    paddingTop: "28px",
    paddingBottom: "26px",
    paddingLeft: "14px",
    paddingRight: "14px"
  },
  activeStepCtr: {
    paddingTop: "28px",
    paddingBottom: "26px",
    marginLeft: "14px",
    marginRight: "14px",
    borderBottom: `6px solid ${theme.palette.text.main}`,
    borderRadius: "2px"
  },
  activeStepText: {
    fontFamily: "Inter SemiBold",
    fontize: "24px",
    cursor: "pointer",
    color: theme.palette.text.main
  },
  stepText: {
    fontFamily: "Inter Medium",
    fontize: "24px",
    cursor: "pointer",
    color: "var(--color-text-muted)",
    textAlign: "end"
  },

  // Empty Order
  empty_orders: {
    marginTop: "90px"
  },
  empty_order_image: {
    height: "280px"
  },
  side_header: {
    fontSize: "16px",
    fontWeight: 600,
    textTransform: "capitalize"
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

  // Order List
  container_width: {
    width: "100%"
  },
  order_card: {
    border: `2px solid #dfe7f5`,
    marginTop: "40px !important",
    padding: "22px",
    borderRadius: "8px",
    width: "100% !important",
    maxWidth: "1440px",
    display: "grid !important",
    gridTemplateColumns: "repeat(3, 1fr) !important",
    [theme.breakpoints.down("sm")]: {
      display: "grid !important",
      gridTemplateColumns: "repeat(2, 1fr) !important"
    }
  },
  card_label: {
    fontFamily: "Inter Regular",
    fontSize: "14px",
    lineHeight: "28px"
  },
  card_column: {
    gap: "14px",
    display: "grid !important"
  },
  card_content: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    paddingLeft: "10px",
    lineHeight: "28px",
    textTransform: "capitalize"
  },

  // Store Order
  order_card_store: {
    border: `2px solid #dfe7f5`,
    marginTop: "40px !important",
    padding: "22px",
    borderRadius: "8px",
    width: "100% !important",
    maxWidth: "1440px",
    display: "grid !important",
    gridTemplateColumns: "1fr 1.2fr 1.2fr 1fr !important",
    columnGap: "7px !important",
    [theme.breakpoints.down("sm")]: {
      display: "grid !important",
      gridTemplateColumns: "1fr !important"
    }
  },
  order_detail: {
    padding: "20px 10px 100px 10px",
    maxWidth: "1480px",
    marginLeft: "auto",
    marginRight: "auto"
  },
  back_button: {
    fontFamily: "Inter Medium",
    color: theme.palette.secondary.main,
    fontSize: "14px",
    cursor: "pointer"
  },
  detail_header: {
    marginBottom: "0px",
    [theme.breakpoints.down("sm")]: {
      marginBottom: "10px"
    }
  },
  instore_order_detail_header: {
    marginTop: "30px"
  },
  center_align: {
    display: "flex",
    alignSelf: "center"
  },
  order_details_sideHeader: {
    fontFamily: "Inter SemiBold",
    fontSize: "24px",
    marginTop: "-5px"
  },
  vertical_divider: {
    height: "32px",
    width: "1px",
    background: theme.palette.text.grey,
    display: "flex",
    alignSelf: "center",
    margin: "0px 10px"
  },
  total_text: {
    fontFamily: "Inter SemiBold",
    fontSize: "16px",
    textTransform: "capitalize"
  },
  header_content: {
    fontFamily: "Inter Regular",
    fontSize: "16px",
    letterSpacing: "0px"
  },
  order_detail_box: {
    marginTop: "20px",
    paddingTop: "35px",
    borderTop: `2px solid #dfe7f5`,
    display: "grid",
    gridTemplateColumns: "60% 35%",
    gap: "0px",
    [theme.breakpoints.down("md")]: {
      gridTemplateColumns: "1fr"
    }
  },
  order_list: {
    marginBottom: "auto"
  },
  heading: {
    fontFamily: "Inter SemiBold",
    fontSize: "18px",
    textTransform: "capitalize"
  },
  product_grid: {
    border: `2px solid #dfe7f5`,
    borderRadius: "8px",
    padding: "26px",
    width: "-webkit-fill-available",
    marginBottom: "35px"
  },
  product_img: {
    width: "110px !important",
    height: "110px !important",
    aspectRatio: 1 / 1,
    borderRadius: "8px",
    [theme.breakpoints.down("lg")]: {
      width: "100px !important",
      height: "100px !important"
    },
    [theme.breakpoints.down("md")]: {
      width: "90px !important",
      height: "90px !important"
    },
    [theme.breakpoints.down("sm")]: {
      width: "70px !important",
      height: "70px !important",
      marginBottom: "8px"
    }
  },
  cancel_btn_text: {
    fontFamily: "Inter Medium",
    fontSize: "14px"
  },
  txt: {
    fontFamily: "Inter Regular",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "22px",
    wordBreak: "break-all"
  },
  shipping_payment: {
    display: "grid",
    gridTemplateColumns: "1fr"
    // [theme.breakpoints.down("sm")]: {},
  },
  address_box: {
    borderRadius: "8px",
    border: `2px solid #dfe7f5`,
    marginBottom: "auto"
  },
  shipping_detail: {
    padding: "24px 26px",
    borderBottom: `1px solid #dfe7f5`
  },
  divider: {
    height: "1px",
    width: "100%",
    background: "#dfe7f5",
    display: "flex",
    alignSelf: "center"
  },
  muted_header: {
    fontFamily: "Inter Regular",
    color: "var(--color-text-secondary)",
    fontSize: "14px",
    fontWeight: 400,
    lineHeight: "22px"
  },
  details_txt: {
    fontFamily: "Inter Regular",
    fontSize: "16px",
    fontWeight: 500,
    lineHeight: "22px"
  },
  view_all: {
    fontFamily: "Inter SemiBold ",
    fontSize: "18px",
    color: "#fc68a2",
    cursor: "pointer",
    lineHeight: "22px"
  },
  divider_1: {
    borderBottom: `2px solid #dfe7f5`,
    padding: "8px 26px 0px",
    width: "inherit",
    marginBottom: "8px"
  },
  header_1: {
    fontFamily: "Inter SemiBold",
    fontSize: "16px",
    padding: "0px"
  },
  summary_Heading: {
    fontFamily: "Inter Regular",
    fontWeight: 400,
    fontSize: "14px",
    color: "var(--color-text-secondary)"
  },
  textAlignEnd: {
    textAlign: "end"
  },
  pointer: {
    cursor: "pointer"
  },
  Overflow: {
    overflowX: "auto"
  },
  table_header_box: {
    width: "100%",
    maxWidth: "100%",
    [theme.breakpoints.down("md")]: {
      width: "1200px",
      maxWidth: "1200px"
    }
  },
  table_cell_box: {
    width: "100%",
    maxWidth: "100%",
    [theme.breakpoints.down("md")]: {
      width: "1200px",
      maxWidth: "1200px"
    }
  },
  summary_header: {
    height: "46px",
    backgroundColor: "var(--color-surface-muted)",
    display: "grid",
    gridTemplateColumns: "1fr 0.7fr  0.7fr 1fr 1fr 1fr 1fr",
    padding: "10px 30px 10px 30px",
    gap: "5px",
    alignItems: "center"
  },
  summary_body: {
    display: "grid",
    gridTemplateColumns: "1fr 0.7fr  0.7fr 1fr 1fr 1fr 1fr",
    padding: "10px 30px 10px 30px",
    gap: "5px",
    alignItems: "center"
  },
  varientSize: {
    fontFamily: "Inter Regular",
    fontWeight: 600,
    fontSize: "12px",
    lineHeight: "18px",
    color: "var(--color-text-secondary)"
  },
  Address_text: {
    fontFamily: "Inter Regular",
    fontWeight: 400,
    fontSize: "12px",
    color: "var(--color-text-primary)"
  },
  Agenda_Text: {
    fontFamily: "Inter Regular",
    fontWeight: 600,
    fontSize: "12px",
    color: "var(--color-text-primary)"
  },
  summary_sub_heading: {
    fontFamily: "Inter Regular",
    fontWeight: 400,
    fontSize: "14px"
  },
  status_time: {
    fontFamily: "Inter Regular",
    fontSize: "12px"
  },
  order_image: {
    width: "109px",
    height: "120px",
    borderRadius: "8px",
    objectFit: "cover",
    border: `1px solid rgb(223, 231, 245)`
  },
  order_detail_info: {
    border: `2px solid #dfe7f5`,
    padding: "30px",
    borderRadius: "8px",
    marginBottom: "40px"
  },
  cancel_btn: {
    minHeight: "40px",
    width: "111px",
    height: "40px",
    marginBottom: "5px"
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
  stepper: {
    height: "150px"
  },
  stepper_div: {
    padding: "0px",
    width: "120%"
  },
  view_tracking: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    color: theme.palette.text.pinktext,
    cursor: "pointer"
  },
  order_info_label: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    marginRight: "10px",
    marginBottom: "5px"
  },
  order_info_content: {
    fontFamily: "Inter Regular",
    fontSize: "14px",
    whiteSpace: "nowrap",
    marginTop: "2px"
  },
  review_btn_1: {
    display: "flex",
    justifyContent: "flex-end",
    [theme.breakpoints.down("sm")]: {
      justifyContent: "flex-start"
    }
  },
  cancel_reason: {
    backgroundColor: "var(--color-surface-muted)",
    borderRadius: "8px",
    height: "100px",
    padding: "20px 0px 20px 26px",
    maxWidth: "660px",
    marginBottom: "20px"
  },
  label: {
    fontFamily: "Inter SemiBold",
    fontSize: "14px",
    paddingBottom: "10px"
  },
  promo_card: {
    margin: "30px 0px 10px",
    padding: "30px",
    borderRadius: "8px",
    border: `2px solid #dfe7f5`,
    marginLeft: "auto",
    marginRight: "auto"
  },
  sub_total: {
    borderBottom: `1px solid #dfe7f5`,
    padding: "20px 0px"
  },
  payment_text: {
    fontFamily: "Inter Regular",
    color: theme.palette.text.grey,
    fontSize: "16px"
  },
  payment_amount: {
    fontFamily: "Inter Regular",
    fontSize: "16px",
    wordWrap: "break-word",
    textAlign: "end"
  },
  shipping: {
    borderBottom: `1px solid #dfe7f5`,
    padding: "20px 0px"
  },
  header: {
    fontFamily: "Inter SemiBold",
    fontSize: "24px",
    textTransform: "capitalize"
  },
  header_border: {
    borderBottom: `2px solid ${theme.palette.text.lightgrey}`,
    marginBottom: "20px"
  }
}))
