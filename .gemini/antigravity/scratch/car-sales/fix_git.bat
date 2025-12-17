@echo off
echo ==========================================
echo       Fixing Git & Pushing to GitHub
echo ==========================================

echo 1. Configuring user...
git config user.email "yashwanth@example.com"
git config user.name "Yashwanth"

echo 2. ensuring branch is named 'main'...
git branch -M main

echo 3. Adding files and committing...
git add .
git commit -m "feat: Initial project setup"

echo 4. Configuring remote...
git remote remove origin 2>nul
git remote add origin https://github.com/yashwanth200030-lang/yashcars.git

echo 5. Pushing code...
echo ------------------------------------------
echo NOTE: If asked, enter your GitHub credentials.
echo ------------------------------------------
git push -u origin main

if errorlevel 1 (
    echo.
    echo !!! Push Failed !!!
    echo Please check the error above.
) else (
    echo.
    echo *** SUCCESS! Project is live on GitHub ***
)
pause
