@echo off
echo 🔍 Starting Fake News Detection System
echo ========================================

echo.
echo 🧠 Checking if model exists...
if not exist "models\quick_model.pkl" (
    echo ❌ Model not found! Training model first...
    python train_quick.py
    if errorlevel 1 (
        echo ❌ Model training failed!
        pause
        exit /b 1
    )
    echo ✅ Model trained successfully!
) else (
    echo ✅ Model found!
)

echo.
echo 🚀 Starting backend server...
start "Backend Server" cmd /c "cd backend && python main.py"

echo ⏳ Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo 🎨 Starting frontend server...
start "Frontend Server" cmd /c "cd frontend && npm run dev"

echo.
echo ========================================
echo 🎉 System Starting!
echo.
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:8000
echo 📚 API Docs: http://localhost:8000/docs
echo.
echo ⚠️  Wait 10-15 seconds for both servers to start
echo 💡 Press Ctrl+C in each window to stop servers
echo ========================================

pause
