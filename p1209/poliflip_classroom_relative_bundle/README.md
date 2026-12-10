# 공약기록(폴리플립) 상대 경로(`../static/...`) 분리 번들

- VS Code에서 `templates/politicians_main.html` 등 원하는 HTML 파일을 열고 **`Alt + B`**로 브라우저에서 바로 확인하실 수 있습니다.
- `static/` 폴더(`css/classroom.css`, `js/tailwind-config.js`, `js/common-ui.js`, `js/pages/*.js`)가 분리되어 있어, 추후 Django로 옮길 때 `{% static '...' %}`로만 치환하면 됩니다.
