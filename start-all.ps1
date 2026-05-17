# Start-All-Services.ps1
$services = @(
    "services/api-gateway",
    "services/auth-service",
    "services/user-service",
    "services/program-service",
    "services/registration-service",
    "services/document-service",
    "services/payment-service",
    "services/certificate-service",
    "services/notification-service",
    "services/reporting-service"
)

foreach ($service in $services) {
    Write-Host "Starting $service..."
    Start-Process -FilePath "cmd.exe" -ArgumentList "/c cd $service && npm install && npm start" -NoNewWindow
}

Write-Host "Starting Frontend..."
Start-Process -FilePath "cmd.exe" -ArgumentList "/c cd frontend && npm install && npm run dev" -NoNewWindow

Write-Host "All services are initiating. Please check ports 8080, 3001-3007, 8084, 8085, and 3000."
