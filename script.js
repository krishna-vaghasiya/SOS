window.onscroll = function() {
    var theta = document.documentElement.scrollTop / 200 % Math.PI;
document.getElementById('refresh_logo').style.transform ='rotate(' + theta + 'rad)';
};


          