@echo off
echo Installing required dependencies...
pip install -r requirements.txt

echo.
echo Starting T5 model download...
python download_models.py --model "T5" --retry 2

echo.
echo Press any key to exit...
pause > nul