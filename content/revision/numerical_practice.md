# Numerical and Procedural Practice

## Map scale

**Problem:** A river is 7.6 cm on a 1:50,000 map. Find ground distance.

**Hint 1:** Multiply map distance by denominator. **Hint 2:** Convert centimetres to kilometres.

**Solution:** `7.6 × 50,000 = 380,000 cm = 3,800 m = 3.8 km`.

**Practice:** A 4.5 km road appears 9 cm long. Find RF. **Answer:** 1:50,000.

## Georeferencing RMSE

**Problem:** Four control-point residual magnitudes are 1, 2, 2, and 3 m. Compute RMSE using the stated scalar residuals.

**Solution:** `sqrt((1²+2²+2²+3²)/4) = sqrt(18/4) = sqrt(4.5) = 2.12 m`.

**Interpretation:** This summarizes fit to control points. It is not an independent accuracy proof.

## NDVI

**Problem:** NIR reflectance is 0.58 and red reflectance is 0.22.

**Solution:** `NDVI = (0.58-0.22)/(0.58+0.22) = 0.36/0.80 = 0.45`.

**Practice:** NIR 0.4, red 0.3. **Answer:** about 0.143.

## Focal mean

**Problem:** Find the 3×3 mean for `2 2 5 / 1 4 7 / 3 5 7`.

**Solution:** Sum = 36; count = 9; output = 4. State how NoData would be handled if present.

## IDW

**Problem:** Values 10 and 20 lie 1 and 2 units from an unknown location. Use power 2.

**Solution:** weights are `1/1²=1` and `1/2²=0.25`. Estimate = `(1×10 + 0.25×20)/(1+0.25) = 15/1.25 = 12`.

**Practice:** Values 12 and 18 are equally distant. **Answer:** 15 for equal weights.

## UTM zone

**Problem:** Estimate UTM zone for longitude 85°E.

**Solution:** `floor((85+180)/6)+1 = floor(44.166...)+1 = 45`.

**Caution:** A national dataset spanning zones needs a deliberate common CRS choice.

## Network cost

**Problem:** Route A times are 4, 8, 3 minutes. Route B times are 5, 4, 7 minutes.

**Solution:** A = 15 minutes; B = 16 minutes. Route A minimizes travel-time impedance even if it may not be shortest in distance.

## Weighted overlay

**Problem:** Standardized scores are slope 80, road access 60, land suitability 90. Weights are 0.4, 0.35, 0.25.

**Solution:** `0.4×80 + 0.35×60 + 0.25×90 = 32 + 21 + 22.5 = 75.5`.

**Quality check:** Weights sum to 1. Repeat with plausible alternative weights to test ranking sensitivity.
