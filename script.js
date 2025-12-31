const cvUpload = document.getElementById("cvUpload");
const cvStatus = document.getElementById("cvStatus");

cvUpload.addEventListener("change", () => {
  if (cvUpload.files.length > 0) {
    cvStatus.textContent = "CV selected: " + cvUpload.files[0].name;
    cvStatus.style.color = "green";
  } else {
    cvStatus.textContent = "No file selected";
    cvStatus.style.color = "red";
  }
});
// bla bla