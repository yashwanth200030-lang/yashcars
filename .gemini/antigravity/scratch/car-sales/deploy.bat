@echo off
echo Configuring remote...
git remote remove origin 2>nul
git remote add origin https://github.com/yashwanth200030-lang/yashcars.git
git branch -M main

echo.
echo Pushing to GitHub...
echo You may be asked to sign in.
echo.
git push -u origin main

if errorlevel 1 (
    echo.
    echo Deployment failed! Please check the error message above.
    echo Common issues:
    echo  - Authentication failed (wrong password/token)
    echo  - Repository doesn't exist at the URL
    echo.
) else (
    echo.
    echo Deployment successful! 🚀
    echo.
)
pause
