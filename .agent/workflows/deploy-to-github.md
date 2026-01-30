---
description: 프로젝트를 GitHub에 업로드하는 방법
---

이 워크플로우는 로컬 Next.js 프로젝트를 GitHub 저장소에 처음으로 업로드하는 단계를 설명합니다.

### 1. GitHub에서 저장소 만들기
1. [GitHub](https://github.com)에 로그인합니다.
2. 오른쪽 상단의 **+** 아이콘을 클릭하고 **New repository**를 선택합니다.
3. **Repository name**을 입력합니다 (예: `ai-background-remover`).
4. **Public** 또는 **Private** 중 하나를 선택합니다.
5. **Create repository** 버튼을 클릭합니다.

### 2. 로컬 프로젝트 설정 및 업로드
터미널에서 다음 명령어를 순서대로 입력하세요.

// turbo
```powershell
# git 초기화 (이미 되어 있을 수 있음)
git init

# 모든 파일 스테이징
git add .

# 첫 번째 커밋
git commit -m "Initialize AI Background Remover project"

# 브랜치 이름을 main으로 설정 (기본값이 master인 경우 대응)
git branch -M main

# 원격 저장소 연결 (GitHub 사이트에서 복사한 주소를 입력하세요)
# [YOUR_REPOS_URL] 예: https://github.com/your-username/ai-background-remover.git
git remote add origin [YOUR_REPOS_URL]

# GitHub로 업로드
git push -u origin main
```

### 3. 참고 사항
- 만약 `git commit` 시 사용자 이메일/이름 설정 오류가 난다면 다음을 실행하세요:
  ```powershell
  git config --global user.email "you@example.com"
  git config --global user.name "Your Name"
  ```
- 이 앱은 브라우저에서 동작하므로 별도의 서버 환경 설정 없이 Vercel 등을 통해 쉽게 배포할 수 있습니다.
