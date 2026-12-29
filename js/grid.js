// GridStack 초기화 (16칸, 1x1 정사각형, 자동 정렬 비활성화, 정수 칸 스냅)
const grid = GridStack.init({
  column: 16,
  minRow: 8,
  cellHeight: 'auto',
  margin: 4,
  mode: 'float',
  animate: true
});

// 초기 위젯 목록 (2x1 welcome, 1x1 Dris)
const initialWidgets = [
  { x: 1, y: 1, w: 2, h: 1, content: 'welcome' },
  { x: 4, y: 1, w: 1, h: 1, content: 'Dris' }
];

grid.load(initialWidgets);
