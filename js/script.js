
$(document).ready(function() {
    // LOGIN MODAL FUNCTIONALITY
      $("#openModalBtn").click(function(event) {
        event.preventDefault();
        $("#myModal").css("display", "flex");
      });

      $(".close-button").click(function() {
        $("#myModal").css("display", "none");
      });
    
    // CART PAGE SELECT ALL BUTTON FUNCTIONALITY
      $("#selectAllCart").click(function(){
        if (this.checked) {
          $(".form-check-input").attr("checked", "checked");
        } else {
          $(".form-check-input").removeAttr("checked");
        }
      });

    // CART PAGE QUANTITY BUTTON FUNCTIONALITY
      $(function() {
        $('.plus').click(function() {
          var $input = $(this).prev('.input-box');
          var val = parseInt($input.val());
          if (val < parseInt($input.attr('max'))) {
            $input.val(val + 1);
          }
        });
        
        $('.minus').click(function() {
          var $input = $(this).next('.input-box');
          var val = parseInt($input.val());
          if (val > parseInt($input.attr('min'))) {
            $input.val(val - 1);
          }
        });
      });

       // FIELD VALIDATION
        // Add custom rule to not allow only spaces
        $.validator.addMethod("noOnlySpaces", function (value, element) {
          return $.trim(value).length > 0;
          }, "Spaces only are not allowed.");

        // Add custom rule for letters only
        $.validator.addMethod("lettersOnly", function (value, element) {
            return /^[a-zA-Z]+$/.test(value);
            }, "Only letters are allowed.");

        // Add custom rule to ensure email ends with .com
        $.validator.addMethod("endsWithCom", function (value, element) {
            if (!value) return false;
            return /\.com$/i.test($.trim(value));
            }, "Email must end with .com.");

        // Add custom rule for PH phone: +639XXXXXXXXX or 09XXXXXXXXX
        $.validator.addMethod("phPhone", function (value, element) {
            if (!value) return false;
            var trimmed = $.trim(value);
            return /^(\+639\d{9}|09\d{9})$/.test(trimmed);
            }, "Enter a valid PH number: +639XXXXXXXXX or 09XXXXXXXXX.");

       // CONTACT FORM VALIDATION
       $("#contactForm").validate({
          rules: {
            firstname: {
              required: true,
              lettersOnly: true,
              noOnlySpaces: true
            },
            lastname: {
              required: true,
              lettersOnly: true,
              noOnlySpaces: true
            },
            email: {
              required: true,
              email: true,
              endsWithCom: true,
              noOnlySpaces: true
            },
            subject: {
              required: true,
              noOnlySpaces: true
            },
            message: {
              required: true,
              noOnlySpaces: true
            }
          },
          messages: {
            firstname: {
              required: "Please enter your first name."
            },
            lastname: {
              required: "Please enter your last name."
            },
            email: {
              required: "Please enter your email.",
              email: "Please enter a valid email with '@'.",
              endsWithCom: "Email must end with .com."
            },
            subject: {
              required: "Please enter a subject."
            },
            message: {
              required: "Please enter your message."
           }
          },
          errorElement: "div",
          errorClass: "error",
          highlight: function(element, errorClass) {
            $(element).addClass("is-invalid");
          },
          unhighlight: function(element, errorClass) {
            $(element).removeClass("is-invalid");
          },
          submitHandler: function (form) {
            alert("Form submitted successfully!");
            form.submit(); // Actually submit the form
          }
      });

      // LOGIN FORM VALIDATION
      $("#loginForm").validate({
        rules: {
          loginemail: {
            required: true,
            email: true,
            endsWithCom: true,
            noOnlySpaces: true
          },
          password: {
            required: true,
            noOnlySpaces: true
          }
        },
        messages: {
          loginemail: {
            required: "Please enter your email.",
            email: "Please enter a valid email address.",
            endsWithCom: "Email must end with .com."
          },
          password: {
            required: "Please enter your password."
          }
        },
        errorElement: "div",
        errorClass: "error",
        highlight: function(element, errorClass) {
          $(element).addClass("is-invalid");
        },
        unhighlight: function(element, errorClass) {
          $(element).removeClass("is-invalid");
        },
        submitHandler: function (form) {
          alert("Login form submitted successfully!");
          form.submit(); // Actually submit the form
        }
      });

      // REGISTER FORM VALIDATION
      $("#registerForm").validate({
        rules: {
          registerfname: {
            required: true,
            lettersOnly: true,
            noOnlySpaces: true
          },
          registerlname: {
            required: true,
            lettersOnly: true,
            noOnlySpaces: true
          },
          registerphone: {
            required: true,
            noOnlySpaces: true,
            phPhone: true
          },
          registeremail: {
            required: true,
            email: true,
            endsWithCom: true,
            noOnlySpaces: true
          },
          registerpassword: {
            required: true,
            noOnlySpaces: true,
            minlength: 6
          },
          registerconfirmpassword: {
            required: true,
            equalTo: "#registerpassword"
          }
        },
        messages: {
          registerfname: {
            required: "Please enter your first name."
          },
          registerlname: {
            required: "Please enter your last name."
          },
          registerphone: {
            required: "Please enter your phone number."
          },
          registeremail: {
            required: "Please enter your email.",
            email: "Please enter a valid email address.",
            endsWithCom: "Email must end with .com."
          },
          registerpassword: {
            required: "Please enter a password.",
            minlength: "Password should be at least 6 characters."
          },
          registerconfirmpassword: {
            required: "Please confirm your password.",
            equalTo: "Passwords do not match."
          }
        },
        errorElement: "div",
        errorClass: "error",
        highlight: function(element, errorClass) {
          $(element).addClass("is-invalid");
        },
        unhighlight: function(element, errorClass) {
          $(element).removeClass("is-invalid");
        },
        submitHandler: function (form) {
          alert("Register form submitted successfully!");
          form.submit();
        }
      });

      // REGISTER PHONE: block letters; allow digits and initial +
      $("#registerphone").on("keypress", function(e) {
        var charCode = e.which || e.keyCode;
        var charStr = String.fromCharCode(charCode);
        // Allow control keys (backspace=8, tab=9, enter=13, delete=46), arrows
        if (charCode === 8 || charCode === 9 || charCode === 13 || charCode === 46) return true;
        if (charCode >= 37 && charCode <= 40) return true; // arrows
        // Allow digits always
        if (/\d/.test(charStr)) return true;
        // Allow '+' only if it's the first character and not already present
        if (charStr === '+' && $(this).val().length === 0) return true;
        e.preventDefault();
        return false;
      });

      // Also sanitize on input (paste cases)
      $("#registerphone").on("input", function() {
        var v = $(this).val();
        // keep leading '+' if present at start, remove other non-digits
        var hasPlus = v.startsWith('+');
        v = v.replace(/[^\d+]/g, '');
        if (hasPlus) {
          // only one plus at start
          v = '+' + v.replace(/\+/g, '').replace(/(\+)(?=.)/g, '');
        } else {
          v = v.replace(/\+/g, '');
        }
        $(this).val(v);
      });

      //
      $("#showRegisterForm").click(function(event) {
        event.preventDefault();
        $(".login").css("display", "none");
        $(".register").css("display", "block");
      });

      $("#showLoginForm").click(function(event) {
        event.preventDefault();
        $(".register").css("display", "none");
        $(".login").css("display", "block");
      });

      // PASSWORD SHOW/HIDE TOGGLE
      $('#showPassReg').click(function() {
        // Check if checkbox is checked
        if ($(this).is(':checked')) {
          // Change input type to text
          $('#registerpassword').attr('type', 'text');
          $('#registerconfirmpassword').attr('type', 'text');
        } else {
          // Change it back to password
          $('#registerpassword').attr('type', 'password');
          $('#registerconfirmpassword').attr('type', 'password');
        }
      });

      $('#showPass').click(function() {
        // Check if checkbox is checked
        if ($(this).is(':checked')) {
          // Change input type to text
          $('#password').attr('type', 'text');

        } else {
          // Change it back to password
          $('#password').attr('type', 'password');
        }
      });

  });