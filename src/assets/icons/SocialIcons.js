import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export function InstagramIcon({ size = 17, color = '#faf5ee' }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round">
      <Rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <Path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <Circle cx="17.5" cy="6.5" r="0.8" fill={color} stroke="none" />
    </Svg>
  );
}

export function FacebookIcon({ size = 17, color = '#faf5ee' }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round">
      <Path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </Svg>
  );
}

export function PinterestIcon({ size = 16, color = '#faf5ee' }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <Path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.057.242-.191.293-.441.177-1.649-.766-2.679-3.171-2.679-5.105 0-4.156 3.02-7.973 8.711-7.973 4.573 0 8.128 3.259 8.128 7.615 0 4.544-2.864 8.2-6.84 8.2-1.336 0-2.592-.695-3.022-1.514l-.823 3.136c-.297 1.144-1.1 2.578-1.639 3.454C9.882 23.824 10.925 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </Svg>
  );
}
