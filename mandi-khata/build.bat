@echo off
title Mandi Khata - Setup banayen
echo.
echo  ================================================
echo   MANDI KHATA - installer (.exe) banaya ja raha hai
echo  ================================================
echo.
echo  [1/2] Zaroori files download ho rahi hain (pehli baar 5-10 minute)...
call npm install
if errorlevel 1 goto fail
echo.
echo  [2/2] Installer banaya ja raha hai...
call npm run dist
if errorlevel 1 goto fail
echo.
echo  ================================================
echo   HO GAYA! "dist" folder kholen:
echo     Mandi Khata Setup 1.6.0.exe   (install karne ke liye)
echo     Mandi Khata 1.6.0.exe         (portable - bina install)
echo  ================================================
start "" "dist"
pause
exit /b 0
:fail
echo.
echo  MASLA HUA. Upar likha error dekhen.
echo  Aam wajah: Node.js install nahi hai ya internet nahi chal raha.
pause
exit /b 1
