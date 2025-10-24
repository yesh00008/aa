@echo off
echo Installing required dependencies...
pip install -r requirements.txt

echo.
echo Starting model download...
python download_models.py

echo.
echo Press any key to exit...
pause > nul