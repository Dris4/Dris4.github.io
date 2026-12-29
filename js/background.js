const VANTA_THEMES = {
  light: {
    highlightColor: 0xffe066,
    midtoneColor: 0xfff3b0,
    lowlightColor: 0xfce883,
    baseColor: 0xfffdf0
  },
  dark: {
    highlightColor: 0x4b3f72,
    midtoneColor: 0x1f2544,
    lowlightColor: 0x121629,
    baseColor: 0x0b0e1a
  }
};

function getInitialTheme() {
  return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
}

const initialTheme = getInitialTheme();
document.documentElement.dataset.theme = initialTheme;

// Vanta.js 안개 배경 효과 초기화
const vantaEffect = VANTA.FOG({
  el: "#vanta-bg",
  mouseControls: true,
  touchControls: true,
  gyroControls: false,
  minHeight: 200.00,
  minWidth: 200.00,
  ...VANTA_THEMES[initialTheme],
  blurFactor: 0.6,
  speed: 1.0,
  zoom: 1.0
});

// 테마 전환 시 Vanta Fog 색상 실시간 반영
window.setBackgroundTheme = function (theme) {
  const palette = VANTA_THEMES[theme] || VANTA_THEMES.light;
  vantaEffect.setOptions(palette);
};
