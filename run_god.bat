@echo off
:: Launch the God website in the default browser
start "" "%~dp0index.html"

:: Optional: organize media files (pictures and videos) by extension
:: Move any .jpg, .jpeg, .png, .gif files into the pictures folder
move /Y "%~dp0*.jpg" "%~dp0pictures" >nul 2>&1
move /Y "%~dp0*.jpeg" "%~dp0pictures" >nul 2>&1
move /Y "%~dp0*.png" "%~dp0pictures" >nul 2>&1
move /Y "%~dp0*.gif" "%~dp0pictures" >nul 2>&1

:: Move common video formats into the videos folder
move /Y "%~dp0*.mp4" "%~dp0videos" >nul 2>&1
move /Y "%~dp0*.webm" "%~dp0videos" >nul 2>&1
move /Y "%~dp0*.avi" "%~dp0videos" >nul 2>&1
move /Y "%~dp0*.mov" "%~dp0videos" >nul 2>&1

:: End of script
