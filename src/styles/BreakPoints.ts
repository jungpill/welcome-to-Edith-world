export const sizes = {
    mobile: '480px',
    tablet: '768px',
    laptop: '1024px',
    desktop: '1440px',
    desktopLarge: '2560px',
  };

// 지원하지 않는 화면: 태블릿(768px) 미만이거나, 가로로 눕힌 휴대폰
export const unsupportedMedia =
    '(max-width: 767px), (max-height: 500px) and (orientation: landscape) and (pointer: coarse)';

// 세로 모드 패드: 좌우 다이어리 대신 위(프로필) / 아래(콘텐츠)로 쌓는 레이아웃
export const tabletPortraitMedia =
    '(orientation: portrait) and (max-width: 1024px)';
