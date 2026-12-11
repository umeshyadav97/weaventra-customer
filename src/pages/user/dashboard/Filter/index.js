import { Button, ClickAwayListener, Grid, Typography } from "@mui/material"
import React from "react"
import { useStyles } from "@local/styles/filtersStyle"
import CustomSelect from "@local/components/Select"
import { useEffect } from "react"
import FilterIcon from "@local/assets/images/icons/FilterIconGrey.svg"
import Image from "next/image"
import MultiSelectCheckBox from "@local/components/MultiSelectCheckBox"
import MultiSelectChip from "@local/components/MultiSelectChip"
import ExpandMore from "@mui/icons-material/ExpandMore"
import ExpandLess from "@mui/icons-material/ExpandLess"
import DropdownRange from "@local/components/DropDownRange"

const ProductFilter = ({
  SORT_FILTER,
  sortValue,
  handleSort,
  fetchCategory,
  category,
  activeTab,
  changeTab,
  moreFilter,
  openFilter,
  handleClear,
  fetchSubCategory,
  subCategory,
  handleSubCategoryChange,
  selectedSubCategorylist,
  SizeList,
  selectedSizelist,
  fetchSizes,
  handleSizeChange,
  color,
  selectedColorlist,
  handleColorChange,
  fetchColors,
  isExpanded,
  handleClick,
  Price_listLabel,
  Price_Label,
  handlePriceChangeSelect,
  Price_list,
  setPrice_list,
  handleSubCategoryCheckBox,
  handleSizeCheckBox,
  handleColorCheckBox
}) => {
  const styles = useStyles()

  useEffect(() => {
    fetchCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchFilters = async () => {
    await fetchSubCategory()
    await fetchSizes()
    await fetchColors()
  }

  useEffect(() => {
    fetchFilters()

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab])

  return (
    <React.Fragment>
      <Grid container justifyContent="space-between" sx={styles.filter_section}>
        <Grid container item xs={12} sm={10} spacing={2}>
          <Grid item xs={12} sm={4} display="flex" alignItems="center">
            <CustomSelect
              id="sort"
              placeholder="Sort By:"
              style={{
                width: "12em"
              }}
              items={SORT_FILTER}
              value={sortValue}
              onChange={handleSort}
            />
          </Grid>
          {/*Category Tab */}
          <Grid item display="flex" alignItems="center" xs={12} sm={8} spacing={1}>
            <Grid container sx={styles.CategoryGrid}>
              {category?.map((step) => {
                return (
                  <Grid
                    key={step.id}
                    sx={activeTab === step.tab ? styles.activeStepCtr : styles.stepCtr}
                    onClick={() => changeTab(step.id)}>
                    <Typography
                      sx={activeTab === step.tab ? styles.activeStepText : styles.stepText}>
                      {step.title}
                    </Typography>
                  </Grid>
                )
              })}
            </Grid>
          </Grid>
        </Grid>
        {/*Filter Icon */}
        <Grid item xs={4} sm={2} display="flex" alignItems="center">
          <Grid container sx={styles.FilterGrid}>
            <Button sx={styles.filter_button} onClick={() => moreFilter()}>
              <Image src={FilterIcon} alt="i" />
              <Typography sx={styles.activeStepText} ml={1}>
                Filters
              </Typography>
            </Button>
          </Grid>
        </Grid>
        {openFilter && (
          <Grid container spacing={1} mt={1} justifyContent="space-between">
            <Grid container item xs={12} sm={10} md={11}>
              <Grid item>
                <MultiSelectCheckBox
                  filterTag="Sub-Category"
                  items={subCategory}
                  handleChange={handleSubCategoryChange}
                  selectedItems={selectedSubCategorylist}
                  handleCheckBox={handleSubCategoryCheckBox}
                  styles={{ width: "200px" }}
                />
              </Grid>
              <Grid item>
                <MultiSelectChip
                  items={color}
                  filterTag="Color"
                  selectedItems={selectedColorlist}
                  handleChange={handleColorChange}
                  handleCheckBox={handleColorCheckBox}
                  styles={{ width: "200px" }}
                />
              </Grid>
              <Grid item mt={1} sx={{ width: "200px" }}>
                <Grid
                  container
                  justifyContent="space-between"
                  onClick={handleClick}
                  style={{ borderRadius: 8, height: 40 }}
                  sx={styles.PriceGrid}>
                  <Typography className={styles.filter_type}>Price Range</Typography>
                  <div className={styles.expand}>
                    {isExpanded ? <ExpandLess /> : <ExpandMore />}
                  </div>
                </Grid>
                {isExpanded && (
                  <ClickAwayListener onClickAway={handleClick}>
                    <Grid container direction="column" sx={styles.PricePaper}>
                      <DropdownRange
                        id="price-range"
                        isSecondary
                        items={Price_listLabel}
                        selectedItems={Price_listLabel}
                        label={Price_Label}
                        onSelect={handlePriceChangeSelect}
                        ShowReset={true}
                        ShowSlider={true}
                        SliderValue={Price_list}
                        SliderData={setPrice_list}
                        SliderMin={1}
                        SliderMax={9999}
                        SliderStep={10}
                        SliderStartlabel="Start Price"
                        SliderEndlabel="End Price"
                        ShowSliderField={true}
                        LabelClass={styles.Multiselectlabel}
                        SlectItemcls={styles.MultiSelectListItems}
                        MultiSelectCss={styles.Multiselect}
                      />
                    </Grid>
                  </ClickAwayListener>
                )}
              </Grid>
              <Grid item>
                <MultiSelectCheckBox
                  filterTag="Size"
                  items={SizeList}
                  handleChange={handleSizeChange}
                  selectedItems={selectedSizelist}
                  handleCheckBox={handleSizeCheckBox}
                  styles={{ width: "200px" }}
                />
              </Grid>
            </Grid>
            <Grid item xs={12} sm={2} md={1} display="flex" alignItems="center">
              <Typography onClick={handleClear} sx={styles.clear}>
                CLEAR ALL
              </Typography>
            </Grid>
          </Grid>
        )}
      </Grid>
    </React.Fragment>
  )
}

export default ProductFilter
