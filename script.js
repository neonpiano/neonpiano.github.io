document.addEventListener('DOMContentLoaded', function() {
    const iosBtn = document.getElementById('ios-download');
    const androidBtn = document.getElementById('android-download');
    
    iosBtn.addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your iOS App Store link
        // window.open('https://apps.apple.com/app/your-app-id', '_blank');
        alert('Please set your iOS App Store link');
    });
    
    androidBtn.addEventListener('click', function(e) {
        e.preventDefault();
        // Replace with your Google Play Store link
        // window.open('https://play.google.com/store/apps/details?id=your.package.name', '_blank');
        alert('Please set your Google Play Store link');
    });
});