window.onload = function () {
    var seconds = 0;
    var milliseconds = 0;
    var appendmilliseconds = document.getElementById("milliseconds");
    var appendSeconds = document.getElementById("Seconds")
    var buttonStart = this.document.getElementById('button-start')
     var buttonStop = this.document.getElementById('button-stop')
      var buttonReset = this.document.getElementById('button-reset')
      var interval;
      buttonStart.onclick = function(){
        clearInterval(interval);
        interval = setInterval(startTimer , 10);

      }
      buttonStop.onclick = function(){
        clearInterval(interval);
      }
      buttonReset.onclick = function(){
        clearInterval(interval);
        milliseconds = "00";
        seconds = "00";
        appendmilliseconds.innerHTML = milliseconds;
        appendSeconds.innerHTML = seconds;
      }
      function startTimer(){
        milliseconds++;
        if(milliseconds<=9){
            appendmilliseconds.innerHTML = "0"+milliseconds;
        }
        if(milliseconds>9) {
            appendmilliseconds.innerHTML = milliseconds;
        }
        if(milliseconds>99) {
            seconds++;
            appendSeconds.innerHTML = "0" + seconds;
            milliseconds = "0";
            appendmilliseconds.innerHTML = "0" + 0;
        }
        if(seconds>9){
            appendSeconds.innerHTML = seconds;
        }
      }
    

}