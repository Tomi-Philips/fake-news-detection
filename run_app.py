"""
Single script to run both backend and frontend for the fake news detection system
"""
import subprocess
import sys
import os
import time
import threading
import signal
from pathlib import Path

class FakeNewsApp:
    def __init__(self):
        self.backend_process = None
        self.frontend_process = None
        self.running = True
        
    def check_python_packages(self):
        """Check if required Python packages are installed"""
        required_packages = [
            'fastapi', 'uvicorn', 'torch', 'transformers', 
            'scikit-learn', 'pandas', 'nltk'
        ]
        
        missing_packages = []
        for package in required_packages:
            try:
                __import__(package)
            except ImportError:
                missing_packages.append(package)
        
        if missing_packages:
            print(f"❌ Missing Python packages: {', '.join(missing_packages)}")
            print("Installing missing packages...")
            try:
                subprocess.check_call([
                    sys.executable, '-m', 'pip', 'install'
                ] + missing_packages)
                print("✅ Packages installed successfully!")
            except subprocess.CalledProcessError:
                print("❌ Failed to install packages. Please install manually:")
                print(f"py -m pip install {' '.join(missing_packages)}")
                return False
        
        return True
    
    def check_node_modules(self):
        """Check if Node.js dependencies are installed"""
        frontend_path = Path("frontend")
        node_modules_path = frontend_path / "node_modules"
        
        if not node_modules_path.exists():
            print("📦 Installing frontend dependencies...")
            try:
                subprocess.check_call(
                    ["npm", "install"], 
                    cwd=frontend_path,
                    shell=True
                )
                print("✅ Frontend dependencies installed!")
            except subprocess.CalledProcessError:
                print("❌ Failed to install frontend dependencies.")
                print("Please ensure Node.js and npm are installed, then run:")
                print("cd frontend && npm install")
                return False
        
        return True
    
    def start_backend(self):
        """Start the FastAPI backend"""
        print("🚀 Starting backend server...")
        try:
            # Install FastAPI and uvicorn if not present
            try:
                import fastapi
                import uvicorn
            except ImportError:
                print("Installing FastAPI and uvicorn...")
                subprocess.check_call([
                    sys.executable, '-m', 'pip', 'install',
                    'fastapi', 'uvicorn[standard]'
                ])

            self.backend_process = subprocess.Popen([
                sys.executable, 'main.py'
            ], cwd="backend", shell=True)

            print("✅ Backend server started on http://localhost:8000")
            return True

        except Exception as e:
            print(f"❌ Failed to start backend: {e}")
            return False
    
    def start_frontend(self):
        """Start the React frontend"""
        print("🎨 Starting frontend server...")
        try:
            # Check if npm is available using cmd
            subprocess.check_call(
                ['cmd', '/c', 'npm --version'],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL
            )

            self.frontend_process = subprocess.Popen([
                'cmd', '/c', 'npm run dev'
            ], cwd="frontend")

            print("✅ Frontend server started on http://localhost:3000")
            return True

        except subprocess.CalledProcessError:
            print("❌ npm not found. Please install Node.js and npm")
            print("Download from: https://nodejs.org/")
            return False
        except Exception as e:
            print(f"❌ Failed to start frontend: {e}")
            return False
    
    def wait_for_backend(self, timeout=30):
        """Wait for backend to be ready"""
        import requests
        import time
        
        print("⏳ Waiting for backend to be ready...")
        start_time = time.time()
        
        while time.time() - start_time < timeout:
            try:
                response = requests.get("http://localhost:8000/health", timeout=5)
                if response.status_code == 200:
                    print("✅ Backend is ready!")
                    return True
            except:
                pass
            time.sleep(2)
        
        print("⚠️ Backend may not be fully ready, but continuing...")
        return False
    
    def signal_handler(self, signum, frame):
        """Handle Ctrl+C gracefully"""
        print("\n🛑 Shutting down servers...")
        self.running = False
        
        if self.backend_process:
            self.backend_process.terminate()
            print("✅ Backend server stopped")
        
        if self.frontend_process:
            self.frontend_process.terminate()
            print("✅ Frontend server stopped")
        
        sys.exit(0)
    
    def run(self):
        """Main run method"""
        print("🔍 Fake News Detection System")
        print("=" * 40)
        
        # Set up signal handler for graceful shutdown
        signal.signal(signal.SIGINT, self.signal_handler)
        
        # Check dependencies
        print("🔧 Checking dependencies...")
        
        if not self.check_python_packages():
            return
        
        if not self.check_node_modules():
            return
        
        # Start backend
        if not self.start_backend():
            return
        
        # Wait a bit for backend to start
        time.sleep(3)
        
        # Start frontend
        if not self.start_frontend():
            if self.backend_process:
                self.backend_process.terminate()
            return
        
        # Wait for backend to be ready
        try:
            self.wait_for_backend()
        except ImportError:
            print("⚠️ requests package not found, skipping backend health check")
            print("Installing requests...")
            subprocess.check_call([sys.executable, '-m', 'pip', 'install', 'requests'])
        
        print("\n" + "=" * 50)
        print("🎉 Fake News Detection System is running!")
        print("📱 Frontend: http://localhost:3000")
        print("🔧 Backend API: http://localhost:8000")
        print("📚 API Docs: http://localhost:8000/docs")
        print("=" * 50)
        print("\n💡 Press Ctrl+C to stop both servers")
        
        # Keep the script running
        try:
            while self.running:
                time.sleep(1)
        except KeyboardInterrupt:
            self.signal_handler(None, None)

def main():
    """Main entry point"""
    app = FakeNewsApp()
    app.run()

if __name__ == "__main__":
    main()
