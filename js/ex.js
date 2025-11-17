$(function(){
    
    $("p").click(function(){
        $(".pop").fadeOut(1000);
        $("body").removeClass("scroll_none");
    });
});


$(function () {
    $(".box5 li").hide();
    $(".box5 li:nth-child(1)").show();
    setInterval(function () {
        $(".box5 li:nth-child(1)").fadeOut().next().fadeIn().end().appendTo(".box5")
    },3000);
});