import React from "react"
import OriginalIcon from "@local/assets/images/icons/original_logo.svg"
import Image from "next/image"
import { Grid, Typography } from "@mui/material"
import styles from "./Footer.module.css"

const footerRow = [
  {
    id: 1,
    text: `FAQ's`,
    link: "/cms/faqs/faq-customers"
  },
  {
    id: 2,
    text: `Terms & Conditions`,
    link: "/cms/terms-and-conditions-customers"
  },
  {
    id: 3,
    text: `Terms of Use`,
    link: "/cms/terms-and-conditions-customers"
  },
  {
    id: 4,
    text: `Shipping`,
    link: "/cms/shipping-customers"
  },
  {
    id: 5,
    text: `Cancellation`,
    link: "/cms/cancellation-customers"
  },
  {
    id: 6,
    text: `Returns`,
    link: "/cms/returns-customers"
  },
  {
    id: 7,
    text: `Privacy Policy`,
    link: "/cms/privacy-policy-customers"
  },
  {
    id: 8,
    text: `Site Map`,
    link: "/cms/sitemap-customers"
  }
]

const footerRow1 = [
  {
    id: 1,
    img: OriginalIcon,
    text1: "100 % ORIGINAL ",
    text2: "products at seller.com"
  }
]

const Footer = () => {
  const DAY = new Date()
  const YEAR = DAY.getFullYear()

  return (
    <React.Fragment>
      <Grid container className={styles.footer_main} direction="column">
        <Grid item container spacing={4} className={styles.footer_top}>
          {/* Row-1 */}
          <Grid item container direction="column" xs={12} sm={6} md={6}>
            <Grid item>
              <Typography variant="h4" className={styles.footer_header}>
                Useful Links
              </Typography>
            </Grid>
            {footerRow.map((item) => (
              <Grid item key={item.id}>
                <Typography variant="h4" className={styles.links}>
                  {/* TO DO */}
                  {/* {item.link ? <a href={item.link}>{item.text}</a> : item.text} */}
                  {item.text}
                </Typography>
              </Grid>
            ))}
          </Grid>
          {/* Row-2 */}
          <Grid item container direction="column" xs={12} sm={6} md={6}>
            {footerRow1.map((item) => (
              <Grid
                item
                container
                direction="row"
                key={item.id}
                spacing={2}
                className={styles.footer_header}
                style={{ gap: 10 }}>
                <Grid item xs={2}>
                  <Image src={item.img} alt="logo" />
                </Grid>
                <Grid item xs={8}>
                  <span>{item.text1}</span>
                  <span className={styles.static_content_font}>{item.text2}</span>
                </Grid>
              </Grid>
            ))}
          </Grid>
        </Grid>
        {/* Below-divider */}
        <Grid item container className={styles.footer_bottom} justifyContent="flex-end">
          <Grid item>
            <Typography variant="h4" className={styles.links} noWrap>
              &#169;
              {`${YEAR || "2021"} Seller, Inc. All Rights Reserved`}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
    </React.Fragment>
  )
}

export default Footer
