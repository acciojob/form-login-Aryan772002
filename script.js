function getFormvalue() {
      const fname = document.querySelector('input[name="fname"]').value.trim();
      const lname = document.querySelector('input[name="lname"]').value.trim();
      const fullName = [fname, lname].filter(Boolean).join(' ');
      alert(fullName || "Please enter a name.");
    }