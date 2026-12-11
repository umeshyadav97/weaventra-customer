import { Box, Chip, Typography } from "@mui/material"
import React, { useEffect } from "react"

const ProductCategoryFilter = ({ category, activeTab, changeTab, fetchCategory }) => {
  useEffect(() => {
    fetchCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Box
      id="categories"
      component="section"
      aria-labelledby="shop-categories-heading"
      sx={{
        width: "100%",
        boxSizing: "border-box",
        mb: { xs: 3, md: 4 },
        p: { xs: 2, md: 3 },
        border: "1px solid var(--color-border)",
        borderRadius: { xs: 3, md: 4 },
        backgroundColor: "var(--color-surface)",
        scrollMarginTop: 3
      }}>
      <Box sx={{ mb: 2 }}>
        <Typography
          id="shop-categories-heading"
          component="h2"
          sx={{
            color: "var(--color-primary)",
            fontSize: { xs: "1.2rem", md: "1.5rem" },
            fontWeight: 700
          }}>
          Shop by category
        </Typography>
        <Typography sx={{ mt: 0.5, color: "var(--color-text-secondary)", fontSize: ".95rem" }}>
          Find something you love from our collection.
        </Typography>
      </Box>
      <Box
        role="group"
        aria-label="Product categories"
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 0.5,
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" }
        }}>
        {(category.length ? category : [{ id: "all", title: "All", tab: "all" }]).map((item) => {
          const selected = activeTab === item.tab
          return (
            <Chip
              key={item.id}
              label={item.title}
              onClick={() => changeTab(item.id)}
              aria-pressed={selected}
              variant={selected ? "filled" : "outlined"}
              sx={{
                flex: "0 0 auto",
                height: 42,
                px: 0.5,
                borderRadius: 999,
                borderColor: "var(--color-border)",
                backgroundColor: selected ? "var(--color-primary)" : "var(--color-background)",
                color: selected ? "#fff" : "var(--color-text-secondary)",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: selected
                    ? "var(--color-primary-hover)"
                    : "var(--color-primary-light)"
                }
              }}
            />
          )
        })}
      </Box>
    </Box>
  )
}

export default ProductCategoryFilter
