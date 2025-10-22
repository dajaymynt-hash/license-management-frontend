/**
 * Utility functions for dynamic font sizing based on text length
 */

/**
 * Calculates appropriate font size for currency values based on text length
 * @param text - The text to measure
 * @param baseFontSize - Base font size in rem (default: 2.8)
 * @param minFontSize - Minimum font size in rem (default: 1.2)
 * @param maxFontSize - Maximum font size in rem (default: 2.8)
 * @returns Font size in rem as a string
 */
export const getDynamicFontSize = (
  text: string,
  baseFontSize: number = 2.8,
  minFontSize: number = 1.2,
  maxFontSize: number = 2.8
): string => {
  const textLength = text.length;
  
  // Define breakpoints for different text lengths
  const breakpoints = [
    { maxLength: 6, fontSize: maxFontSize },      // $1,234 (short)
    { maxLength: 8, fontSize: 2.0 },              // $12,345 (medium)
    { maxLength: 10, fontSize: 1.6 },             // $123,456 (long)
    { maxLength: 12, fontSize: 1.4 },             // $1,234,567 (very long)
    { maxLength: 15, fontSize: 1.2 },             // $12,345,678 (extremely long)
    { maxLength: Infinity, fontSize: minFontSize } // $123,456,789+ (maximum)
  ];
  
  // Find the appropriate font size based on text length
  const breakpoint = breakpoints.find(bp => textLength <= bp.maxLength);
  const fontSize = breakpoint?.fontSize || minFontSize;
  
  // Ensure font size is within bounds
  return `${Math.max(minFontSize, Math.min(maxFontSize, fontSize))}rem`;
};

/**
 * Calculates font size specifically for currency values with special handling
 * @param value - The numeric value
 * @param currency - Currency symbol (default: '$')
 * @param decimals - Number of decimal places (default: 2)
 * @returns Object with formatted value and calculated font size
 */
export const getCurrencyFontSize = (
  value: number,
  currency: string = '$',
  decimals: number = 2
): { value: string; fontSize: string } => {
  const formattedValue = `${currency}${value.toFixed(decimals)}`;
  const fontSize = getDynamicFontSize(formattedValue, 2.8, 1.2, 2.8);
  
  return {
    value: formattedValue,
    fontSize
  };
};

/**
 * Calculates font size for large numbers (non-currency)
 * @param value - The numeric value
 * @param maxFontSize - Maximum font size in rem (default: 2.8)
 * @param minFontSize - Minimum font size in rem (default: 1.4)
 * @returns Object with formatted value and calculated font size
 */
export const getNumberFontSize = (
  value: number,
  maxFontSize: number = 2.8,
  minFontSize: number = 1.4
): { value: string; fontSize: string } => {
  const formattedValue = value.toString();
  const fontSize = getDynamicFontSize(formattedValue, maxFontSize, minFontSize, maxFontSize);
  
  return {
    value: formattedValue,
    fontSize
  };
};

/**
 * Hook for responsive font sizing based on container width and text length
 * @param text - The text to measure
 * @param containerWidth - Container width in pixels
 * @param baseFontSize - Base font size in rem
 * @returns Font size in rem as a string
 */
export const useResponsiveFontSize = (
  text: string,
  containerWidth: number,
  baseFontSize: number = 2.8
): string => {
  const textLength = text.length;
  const widthRatio = containerWidth / 300; // Base width of 300px
  
  // Adjust font size based on container width and text length
  let fontSize = baseFontSize;
  
  // Reduce font size for longer text
  if (textLength > 8) {
    fontSize *= 0.8;
  }
  if (textLength > 12) {
    fontSize *= 0.7;
  }
  if (textLength > 16) {
    fontSize *= 0.6;
  }
  
  // Adjust for container width
  fontSize *= Math.min(1, widthRatio);
  
  return `${Math.max(1.0, Math.min(2.8, fontSize))}rem`;
};
