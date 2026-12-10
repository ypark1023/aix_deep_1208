# 공약기록(폴리플립) Django 연동용 번들 (반장 선거 스타일 12페이지)

## 디렉토리 구조
- `static/css/classroom.css` : 반장 선거 게시판 공통 스타일 (모눈종이 배경, `.board-card`, `.soft-btn`, `.pin-dot`, 타임라인 등)
- `static/js/tailwind-config.js` : Tailwind CSS 커스텀 컬러(`cls-*`) 및 Pretendard 폰트 설정
- `static/js/common-ui.js` : 우측 시민 팩트체커 등급 카드(`#rightTierCard`) 및 후원자 광고 숨김(`gongyak_ad_free_v1`) 공통 스크립트
- `static/js/pages/*.js` : 각 페이지 전용 인터랙션 및 시연용 가상 데이터 스크립트 (추후 Django `view` context / API로 교체)
- `templates/politicians_*.html` : `{% load static %}` 및 `{% static '...' %}`가 적용된 12개 Django 템플릿

## Django 설정 예시 (`settings.py`)
```python
TEMPLATES = [
    {
        ...
        "DIRS": [BASE_DIR / "templates"],
        ...
    }
]

STATIC_URL = "/static/"
STATICFILES_DIRS = [BASE_DIR / "static"]
```
