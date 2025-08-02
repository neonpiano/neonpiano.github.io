document.addEventListener('DOMContentLoaded', function() {
    const iosBtn = document.getElementById('ios-download');
    const androidBtn = document.getElementById('android-download');
    
    iosBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('https://apps.apple.com/us/app/neon-piano-8-bit-sound/id6748142534', '_blank');
    });
    
    androidBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.open('https://play.google.com/store/apps/details?id=com.vuniverse.neonpiano', '_blank');
    });
});