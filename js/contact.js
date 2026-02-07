function datasubmit() {
    var stdname = document.getElementById("name").value;
    var stdemail = document.getElementById("email").value;
    var stdmsg = document.getElementById("message").value;



    if (stdname && stdemail && stdmsg) {
        Swal.fire({
            position: "top-end",
            icon: "success",
            title: "Your work has been saved",
            showConfirmButton: false,
            timer: 1500
        });

    }
    else {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
            footer: '<a href="#">Why do I have this issue?</a>'
        });
    }
    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("message").value="";

}


