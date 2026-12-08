import React from "react"
import herosection from "@local/assets/images/icons/heroSection.svg"
import { Grid, Typography } from "@mui/material"
import Image from "next/image"
import { heroStyles } from "@local/styles/heroSectionStyle.js/heroStyle"

const HeroSection = () => {
  const styles = heroStyles()
  return (
    <Grid container mt={4} alignItems="center" justifyContent="space-around">
      <Grid item xs={12} md={6}>
        <Grid item>
          <Typography variant="heading">Fashion That Starts</Typography>
        </Grid>
        <Typography variant="heading">With You</Typography>
        <Grid item>
          <Typography variant="displayTagLine">
            Find a perfect outfit that will suit your soul and body and we provide a powerful tool
            for our customer to customize their perfect outfit.
          </Typography>
        </Grid>
      </Grid>
      <Grid xs={6}>
        <Image src={herosection} loading="lazy" alt="hero" className={styles.hero_img} />
      </Grid>
    </Grid>
  )
}

export default HeroSection
