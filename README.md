# 제목1
## 제목2
### 제목3
#### 제목4
##### 제목5
###### 리액트 앱 실행

-  개발서버 실행
    1. `npm run dev`
 ###### 리액트 앱 설치
-  npm 모듈 설치
    1. `npm i`   
---
#### 깃으로 관리하기
## 각 명령어 설명

- `echo "# react-test" >> README.md`: 터미널에 `# react-test`를 출력하고 `README.md` 파일 끝에 추가합니다. 파일이 없으면 새로 생성됩니다. `>>`는 기존 내용에 덧붙입니다.
- `git init`: !현재 디렉터리를 새 Git 저장소로 초기화하여 `.git` 폴더를 만들고 버전 관리를 시작합니다.
- `git add README.md`: `README.md` 파일을 스테이징 영역에 올려 다음 커밋에 포함되도록 준비합니다.
- `git commit -m "first commit"`: 스테이징된 변경을 커밋으로 기록하고, 커밋 메시지를 `first commit`으로 설정합니다.
- `git branch -M main`: !현재 브랜치의 이름을 `main`으로 변경합니다. `-M`은 강제 이동으로 같은 이름이 있어도 덮어씁니다.
- `git remote add origin https://github.com/goyunjae6-ops/react-test.git`: 로컬 저장소에 `origin`이라는 이름으로 원격 저장소 URL을 추가합니다.
- `git push -u origin main`: 로컬 `main` 브랜치를 원격 `origin`으로 푸시하고, `-u` 옵션으로 이 원격 브랜치를 기본(upstream)으로 설정합니다.