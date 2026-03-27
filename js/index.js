
 $(function () {
      $("[data-bs-toggle='tooltip']").tooltip();
      $("[data-bs-toggle='popover']").popover();
    })
    $('#contacto').on('show.bs.modal',function (e){
      console.log('el modal contacto se esta mostrando');
      $('#contactoBtn').removeClass('btn-outline-success').addClass('btn-primary');
      $('#contacto').prop('disabled', true);
    });
    $('#contacto').on('shown.bs.modal',function(e){
      console.log("el contacto se mostro")
    })
    $('#contacto').on('hide.bs.modal',function(e){
      console.log("el contacto se oculta")
    })
    $('#contacto').on('hidden.bs.modal',function(e){
      console.log("el contacto se oculto")
    })

  document.addEventListener("DOMContentLoaded", function () {    
  // Carousel con intervalo
  var myCarousel = document.querySelector('.carousel')
  var carousel = new bootstrap.Carousel(myCarousel, {
    interval: 1000
  })
})