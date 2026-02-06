Write-Host "Starting PHP Server at http://localhost:8080..."
Write-Host "IMPORTANT: Do NOT close this window while you want the website to run."
Write-Host "Press Ctrl+C to stop the server."

# Start browser
Start-Process "http://localhost:8080"

# Start PHP server
php -S localhost:8080

Write-Host "Server stopped."
Read-Host -Prompt "Press Enter to exit"
